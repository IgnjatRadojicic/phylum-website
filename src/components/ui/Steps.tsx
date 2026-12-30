import type { ReactNode } from 'react';

interface Step {
	title: string;
	text: ReactNode;
}

/** Things that have to be done one after the other. */
export default function Steps({ steps }: { steps: Step[] }) {
	return (
		<ol className="grid gap-6">
			{steps.map(({ title, text }, i) => (
				<li key={title} className="grid grid-cols-[2.5rem_1fr] gap-x-3">
					<span aria-hidden className="pt-0.5 font-title text-lg text-accent">{i + 1}</span>
					<div>
						<h3 className="font-bold">{title}</h3>
						<div className="text-quiet">{text}</div>
					</div>
				</li>
			))}
		</ol>
	);
}
