import type { ReactNode } from 'react';
import type { SectionId } from '../../constants/site';

interface SectionProps {
	id: SectionId;
	title: string;
	/** What it is about, in large letters below the title. */
	intro?: ReactNode;
	children: ReactNode;
}

export default function Section({ id, title, intro, children }: SectionProps) {
	return (
		<section id={id} aria-labelledby={`${id}-title`} className="mx-auto w-full max-w-[1120px] px-6 py-20 min-[900px]:py-28">
			<h2 id={`${id}-title`} className="font-title text-[26px] leading-tight min-[700px]:text-4xl">{title}</h2>
			{intro && <p className="mt-5 max-w-[46rem] text-lg text-quiet min-[700px]:text-xl">{intro}</p>}
			<div className="mt-10">{children}</div>
		</section>
	);
}
