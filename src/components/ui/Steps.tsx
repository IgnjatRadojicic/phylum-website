import type { ReactNode } from 'react';

interface Step {
	title: string;
	text: ReactNode;
}

/** Things that have to be done one after the other, along a line. */
export default function Steps({ steps }: { steps: Step[] }) {
	return (
		<ol>
			{steps.map(({ title, text }, i) => (
				<li key={title} className="relative grid grid-cols-[2.75rem_1fr] gap-x-5 pb-9 last:pb-0 not-last:before:absolute not-last:before:top-11 not-last:before:bottom-0 not-last:before:left-[1.375rem] not-last:before:w-px not-last:before:bg-edge not-last:before:content-['']">
					<span aria-hidden className="grid size-11 place-items-center rounded-full border border-accent/60 bg-ground font-title text-accent">{i + 1}</span>
					<div className="pt-2">
						<h3 className="mb-1 text-lg font-bold">{title}</h3>
						<div className="text-quiet">{text}</div>
					</div>
				</li>
			))}
		</ol>
	);
}
