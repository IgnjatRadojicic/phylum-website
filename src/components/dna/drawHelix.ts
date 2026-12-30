type Color = readonly [number, number, number];

const LOADED: Color = [166, 236, 42], SHINE: Color = [224, 255, 160], WAITING: Color = [56, 80, 95];

const SHARPEST = 2;
const TWIST = 0.0185;  // How much it turns with each pixel
const TURNING = 0.75;  // And with each second
const RUNG_EVERY = 22;
const LOADING_SECONDS = 7;
/** It hesitates in between, as anything does that loads. */
const PACE = [[0, 0], [0.22, 0.31], [0.34, 0.36], [0.60, 0.72], [0.74, 0.77], [1, 1]] as const;
const MOUSE_REACH = 170;

const mix = (a: Color, b: Color, share: number): Color => [a[0] + (b[0] - a[0]) * share, a[1] + (b[1] - a[1]) * share, a[2] + (b[2] - a[2]) * share];
const css = ([r, g, b]: Color, opacity: number) => `rgb(${r} ${g} ${b} / ${opacity})`;
const clamp = (x: number) => Math.min(1, Math.max(0, x));

/** How far it has come after a share of the time. */
export function loadedAfter(share: number) {
	for (let i = 1; i < PACE.length; ++i) {
		const from = PACE[i - 1], to = PACE[i];
		if (from && to && share <= to[0]) {
			const t = (share - from[0]) / (to[0] - from[0]);
			return from[1] + (to[1] - from[1]) * t * t * (3 - 2 * t);
		}
	}
	return 1;
}

/** A double helix as wide as its canvas, which fills with green as soon as somebody sees it. Gives back how to stop it. */
export function drawHelix(canvas: HTMLCanvasElement, isStill: boolean, onLoaded: (share: number) => void): () => void {
	const brush = canvas.getContext('2d');
	if (!brush) return () => undefined;
	let width = 0, height = 0, frame = 0, last = 0, turn = 0, spent = 0;
	let loaded = isStill ? 1 : 0;
	let mouse: number | null = null, bulge = 0;

	function fit() {
		const sharp = Math.min(window.devicePixelRatio, SHARPEST);
		width = canvas.clientWidth;
		height = canvas.clientHeight;
		canvas.width = Math.round(width * sharp);
		canvas.height = Math.round(height * sharp);
		brush?.setTransform(sharp, 0, 0, sharp, 0, 0);
		draw();
	}

	function draw() {
		if (!brush) return;
		brush.clearRect(0, 0, width, height);
		brush.lineCap = 'round';
		const middle = height / 2, head = loaded * width;
		const at = (x: number, strand: 0 | 1) => {
			const near = mouse === null ? 0 : Math.max(0, 1 - Math.abs(x - mouse) / MOUSE_REACH);
			const size = height * (0.27 + 0.13 * bulge * near * near * (3 - 2 * near));
			const phase = x * TWIST + turn + strand * Math.PI;
			return { y: middle + Math.sin(phase) * size, depth: Math.cos(phase) };
		};
		const colorAt = (x: number) => {
			if (x > head) return WAITING;
			return loaded < 1 ? mix(LOADED, SHINE, clamp(1 - (head - x) / 90)) : LOADED;
		};
		const edge = (x: number) => clamp(Math.min(x, width - x) / 90);  // It comes out of the dark at both sides

		for (let x = RUNG_EVERY / 2; x < width; x += RUNG_EVERY) {
			const a = at(x, 0), b = at(x, 1), color = colorAt(x), shown = edge(x) * (x > head ? 0.4 : 0.55);
			for (const [from, to, tone] of [[a.y, middle, color], [middle, b.y, mix(color, x > head ? WAITING : [79, 154, 180], 0.75)]] as const) {
				brush.strokeStyle = css(tone, shown);
				brush.lineWidth = 2.5;
				brush.beginPath();
				brush.moveTo(x, from);
				brush.lineTo(x, to);
				brush.stroke();
			}
		}
		// What lies behind first, then what is in front
		for (const isFront of [false, true]) {
			for (const strand of [0, 1] as const) {
				for (let x = 0; x < width; x += 5) {
					const from = at(x, strand), to = at(x + 5, strand);
					if (from.depth >= 0 !== isFront) continue;
					const light = (from.depth + 1) / 2;
					brush.strokeStyle = css(colorAt(x), edge(x) * (0.28 + 0.72 * light));
					brush.lineWidth = 2 + 3.2 * light;
					brush.beginPath();
					brush.moveTo(x, from.y);
					brush.lineTo(x + 5.5, to.y);
					brush.stroke();
				}
			}
			for (let x = RUNG_EVERY / 2; x < width; x += RUNG_EVERY) {
				for (const strand of [0, 1] as const) {
					const { y, depth } = at(x, strand);
					if (depth >= 0 !== isFront) continue;
					const light = (depth + 1) / 2;
					brush.fillStyle = css(mix(colorAt(x), SHINE, x > head ? 0 : light * 0.5), edge(x) * (0.4 + 0.6 * light));
					brush.beginPath();
					brush.arc(x, y, 2.6 + 2.6 * light, 0, Math.PI * 2);
					brush.fill();
				}
			}
		}
		if (loaded > 0 && loaded < 1) {
			const glow = brush.createRadialGradient(head, middle, 0, head, middle, height * 0.5);
			glow.addColorStop(0, css(SHINE, 0.38));
			glow.addColorStop(1, css(LOADED, 0));
			brush.fillStyle = glow;
			brush.fillRect(head - height, 0, height * 2, height);
		}
	}

	function tick(now: number) {
		frame = requestAnimationFrame(tick);
		const seconds = Math.min((now - last) / 1000, 0.05);
		last = now;
		turn += seconds * TURNING;
		bulge += ((mouse === null ? 0 : 1) - bulge) * Math.min(1, seconds * 6);
		if (loaded < 1) {
			spent += seconds;
			loaded = loadedAfter(spent / LOADING_SECONDS);
			onLoaded(loaded);
		}
		draw();
	}

	const stop = new AbortController();
	const listen = { signal: stop.signal, passive: true };
	const sizes = new ResizeObserver(fit);
	const sight = new IntersectionObserver(entries => {
		cancelAnimationFrame(frame);
		if (entries.at(-1)?.isIntersecting && !isStill) {
			last = performance.now();
			frame = requestAnimationFrame(tick);
		}
	}, { threshold: 0.4 });
	sizes.observe(canvas);
	sight.observe(canvas);
	canvas.addEventListener('pointermove', event => { mouse = event.offsetX; }, listen);
	canvas.addEventListener('pointerleave', () => { mouse = null; }, listen);
	if (isStill) onLoaded(1);
	return () => {
		stop.abort();
		sizes.disconnect();
		sight.disconnect();
		cancelAnimationFrame(frame);
	};
}
