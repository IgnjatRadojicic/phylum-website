import type { ReactNode } from 'react';
import SporeMark, { type SporeState } from './SporeMark';

interface ColumnProps {
	title: string;
	state?: SporeState;
	children: ReactNode;
}

const LINES: Record<SporeState, string> = { ripe: 'from-accent', growing: 'from-accent/60', empty: 'from-edge' };

/** Text below a line that grows out of a spore. Several can stand side by side, however long each is. */
export default function Column({ title, state = 'ripe', children }: ColumnProps) {
	return (
		<div>
			<div aria-hidden className="mb-4 flex items-center gap-2.5">
				<SporeMark state={state} size={30} />
				<span className={`h-px flex-1 bg-linear-to-r ${LINES[state]} to-transparent`} />
			</div>
			<h3 className="mb-4 text-xl font-bold">{title}</h3>
			{children}
		</div>
	);
}
