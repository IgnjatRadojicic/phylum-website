import { useEffect, useState } from 'react';
import { SECTIONS, type SectionId } from '../constants/site';

/** Which part of the page is in the middle of the window. */
export function useActiveSection() {
	const [active, setActive] = useState<SectionId>('home');
	useEffect(() => {
		const observer = new IntersectionObserver(entries => {
			for (const { isIntersecting, target } of entries) if (isIntersecting) setActive(target.id as SectionId);
		}, { rootMargin: '-45% 0px -54% 0px' });
		for (const { id } of SECTIONS) {
			const section = document.getElementById(id);
			if (section) observer.observe(section);
		}
		return () => observer.disconnect();
	}, []);
	return active;
}
