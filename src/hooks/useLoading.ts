import { useEffect, useRef, useState } from 'react';

const SECONDS = 6.5;

/** It hesitates in between, as anything does that loads: after which share of the time it has come how far. */
const PACE = [[0, 0], [0.22, 0.31], [0.34, 0.36], [0.60, 0.72], [0.74, 0.77], [1, 1]] as const;

function loadedAfter(share: number) {
	for (let i = 1; i < PACE.length; ++i) {
		const from = PACE[i - 1], to = PACE[i];
		if (from && to && share <= to[0]) {
			const t = (share - from[0]) / (to[0] - from[0]);
			return from[1] + (to[1] - from[1]) * t * t * (3 - 2 * t);
		}
	}
	return 1;
}

/** Goes from 0 to 1 once somebody sees the element, and stays there. */
export function useLoading<T extends Element>() {
	const ref = useRef<T>(null);
	const [loaded, setLoaded] = useState(0);
	useEffect(() => {
		const element = ref.current;
		if (!element) return;
		let frame = 0, spent = 0, last = 0;
		function tick(now: number) {
			spent += Math.min((now - last) / 1000, 0.05);
			last = now;
			setLoaded(loadedAfter(spent / SECONDS));
			if (spent < SECONDS) frame = requestAnimationFrame(tick);
		}
		const sight = new IntersectionObserver(entries => {
			if (!entries.at(-1)?.isIntersecting) return;
			sight.disconnect();
			if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) spent = SECONDS;
			last = performance.now();
			frame = requestAnimationFrame(tick);
		}, { threshold: 0.35 });
		sight.observe(element);
		return () => {
			sight.disconnect();
			cancelAnimationFrame(frame);
		};
	}, []);
	return [ref, loaded] as const;
}
