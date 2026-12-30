import { useEffect, useRef } from 'react';
import type { SectionId } from '../../constants/site';

const HERO: SectionId = 'home';

export const LOGO_ID = 'logo', STRAND_ID = 'strand';

/** Behind the whole page. It comes after everything that can be read, so that nobody waits for it. */
export default function SporeField() {
	const ref = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		let stop: (() => void) | null = null;
		let isGone = false;
		void import('./drawSpores').then(({ drawSpores }) => {
			const hero = document.getElementById(HERO), logo = document.getElementById(LOGO_ID), strand = document.getElementById(STRAND_ID);
			if (isGone || !ref.current || !hero || !logo || !strand) return;
			stop = drawSpores(ref.current, { hero, logo, strand }, window.matchMedia('(prefers-reduced-motion: reduce)').matches);
			ref.current.style.opacity = '1';
		}).catch(() => undefined);  // The page is whole without them
		return () => {
			isGone = true;
			stop?.();
		};
	}, []);
	return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-0 transition-opacity duration-1000" />;
}
