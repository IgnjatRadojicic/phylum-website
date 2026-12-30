import { useEffect, useRef, useState } from 'react';
import { drawHelix } from './drawHelix';

/** E-DNA is what the heroes of Darkspore are made of, and what its story is about. Only to look at, so it is left out for screen readers. */
export default function Helix() {
	const ref = useRef<HTMLCanvasElement>(null);
	const [percent, setPercent] = useState(0);
	useEffect(() => ref.current ? drawHelix(ref.current, window.matchMedia('(prefers-reduced-motion: reduce)').matches, share => setPercent(Math.floor(share * 100))) : undefined, []);
	const isLoaded = percent === 100;
	return (
		<div aria-hidden>
			<canvas ref={ref} className="block h-32 w-full min-[760px]:h-40" />
			<p className="flex items-baseline justify-center gap-4 font-title text-sm min-[760px]:text-base">
				<span className={isLoaded ? 'text-accent' : 'text-quiet'}>{isLoaded ? 'E-DNA restored' : 'E-DNA loading'}</span>
				{!isLoaded && <span className="w-16 text-accent tabular-nums">{percent}%</span>}
			</p>
		</div>
	);
}
