import { useEffect, useState } from 'react';
import { SECTIONS, type SectionId } from '../constants/site';

/** How far down the window a part has to have come to be the one that is read. */
const LINE = 0.45;

/** Also right for whoever jumps to the end of the page: that is why it looks at all of them, and not at what passes by. */
export function useActiveSection() {
	const [active, setActive] = useState<SectionId>('home');
	useEffect(() => {
		let frame = 0;
		function look() {
			frame = 0;
			const line = window.innerHeight * LINE;
			setActive(SECTIONS.findLast(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line)?.id ?? 'home');
		}
		const soon = () => { frame ||= requestAnimationFrame(look); };
		soon();
		window.addEventListener('scroll', soon, { passive: true });
		window.addEventListener('resize', soon, { passive: true });
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener('scroll', soon);
			window.removeEventListener('resize', soon);
		};
	}, []);
	return active;
}
