import type { ReactNode } from 'react';

interface ColumnProps {
	title: string;
	children: ReactNode;
}

/** Text with a line on top. Several can stand side by side, however long each is. */
export default function Column({ title, children }: ColumnProps) {
	return (
		<div className="border-t border-edge pt-5">
			<h3 className="mb-4 text-xl font-bold">{title}</h3>
			{children}
		</div>
	);
}
