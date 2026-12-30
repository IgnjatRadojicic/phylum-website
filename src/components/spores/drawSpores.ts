import { Geometry, Mesh, Program, Renderer } from 'ogl';
import { settle, step, type Page, type Pointer, type Spore } from './colony';
import { FRAGMENT, VERTEX } from './shaders';

const MOST = 320;
const SHARPEST = 2;
const LONGEST_STEP = 1 / 30;

/** What the spores gather around. */
interface Landmarks {
	hero: HTMLElement;
	logo: HTMLElement;
	/** Its data-loaded says from 0 to 1 how far the strand has come. */
	strand: HTMLElement;
}

/** Draws the spores of the whole page on a canvas that stays where the window is. Gives back how to stop it, or null if this browser cannot. */
export function drawSpores(canvas: HTMLCanvasElement, { hero, logo, strand }: Landmarks, isStill: boolean): (() => void) | null {
	const renderer = new Renderer({ canvas, alpha: true, premultipliedAlpha: true, antialias: false, depth: false, dpr: Math.min(window.devicePixelRatio, SHARPEST), powerPreference: 'low-power' });
	const { gl } = renderer;
	if (!renderer.isWebgl2) return null;
	gl.clearColor(0, 0, 0, 0);

	const room: [number, number] = [1, 1], clock = { value: 0 };
	const place = { size: 4, instanced: 1, data: new Float32Array(MOST * 4), usage: gl.DYNAMIC_DRAW, needsUpdate: true };
	const state = { size: 4, instanced: 1, data: new Float32Array(MOST * 4), usage: gl.DYNAMIC_DRAW, needsUpdate: true };
	const geometry = new Geometry(gl, {
		position: { size: 2, data: new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]) },
		place,
		state,
	});
	const program = new Program(gl, { vertex: VERTEX, fragment: FRAGMENT, uniforms: { room: { value: room }, time: clock }, transparent: true, depthTest: false, depthWrite: false, cullFace: false });
	program.setBlendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
	const mesh = new Mesh(gl, { geometry, program, mode: gl.TRIANGLE_STRIP, frustumCulled: false });

	let spores: Spore[] = [], page: Page | null = null;
	let frame = 0, last = 0, time = 0;
	const pointer: Pointer = { x: 0, y: 0, speedX: 0, speedY: 0, isThere: false };
	let movedAt = 0;

	function fit() {
		const width = document.documentElement.clientWidth, height = window.innerHeight;
		renderer.setSize(width, height);
		canvas.style.width = canvas.style.height = '';  // The style sheet knows better: a phone's bars come and go
		room[0] = width;
		room[1] = height;
		const boxOf = (element: HTMLElement) => { const { top, height: tall } = element.getBoundingClientRect(); return { top: top + window.scrollY, height: tall }; };
		const middle = logo.getBoundingClientRect(), all = boxOf(hero.parentElement ?? hero);
		page = {
			width, height: all.top + all.height, hero: boxOf(hero), strand: boxOf(strand),
			logoX: middle.left + middle.width / 2, logoY: middle.top + middle.height / 2 + window.scrollY, logoWidth: middle.width,
		};
		// An answer that opens makes the page longer, and those above stay where they float
		const before = new Map(spores.map(spore => [spore.key, spore]));
		spores = settle(page).slice(0, MOST).map(spore => before.get(spore.key) ?? spore);
		draw();
	}

	function draw() {
		const scroll = window.scrollY;
		let count = 0;
		for (const spore of spores) {
			const y = spore.y - scroll, reach = spore.radius * 2;
			if (y < -reach || y > room[1] + reach) continue;
			place.data.set([spore.x, y, spore.radius, spore.seed], count * 4);
			state.data.set([spore.speedX / 1500, -spore.speedY / 1500, spore.isBlue ? 1 : 0, spore.opacity], count * 4);
			++count;
		}
		place.needsUpdate = state.needsUpdate = true;
		geometry.instancedCount = count;
		clock.value = time;
		mesh.visible = count > 0;
		renderer.render({ scene: mesh });
	}

	function tick(now: number) {
		frame = requestAnimationFrame(tick);
		const seconds = Math.min((now - last) / 1000, LONGEST_STEP);
		last = now;
		time += seconds;
		if (now - movedAt > 60) pointer.speedX = pointer.speedY = 0;  // It rests
		if (page) step(spores, page, pointer, seconds, time, Number(strand.dataset['loaded']));
		draw();
	}

	function follow(event: PointerEvent) {
		const x = event.clientX, y = event.clientY + window.scrollY;
		const seconds = Math.max((event.timeStamp - movedAt) / 1000, 0.008);
		if (pointer.isThere && seconds < 0.1) {
			pointer.speedX = (x - pointer.x) / seconds;
			pointer.speedY = (y - pointer.y) / seconds;
		}
		movedAt = event.timeStamp;
		pointer.x = x;
		pointer.y = y;
		pointer.isThere = true;
	}

	const leave = () => { pointer.isThere = false; };
	const lift = (event: PointerEvent) => { if (event.pointerType !== 'mouse') leave(); };

	function rest() {
		cancelAnimationFrame(frame);
		if (!document.hidden && !isStill) {
			last = performance.now();
			frame = requestAnimationFrame(tick);
		}
	}

	const stop = new AbortController();
	const listen = { signal: stop.signal, passive: true };
	const sizes = new ResizeObserver(fit);
	sizes.observe(document.body);
	window.addEventListener('resize', fit, listen);
	document.addEventListener('visibilitychange', rest, listen);
	if (isStill) {
		window.addEventListener('scroll', draw, listen);
	} else {
		window.addEventListener('pointermove', follow, listen);
		window.addEventListener('pointerup', lift, listen);
		window.addEventListener('pointercancel', leave, listen);
		document.documentElement.addEventListener('pointerleave', leave, listen);
	}
	fit();
	rest();
	return () => {
		stop.abort();
		sizes.disconnect();
		cancelAnimationFrame(frame);
		gl.getExtension('WEBGL_lose_context')?.loseContext();
	};
}
