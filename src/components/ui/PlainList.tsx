import type { ReactNode } from 'react';

export default function PlainList({ items }: { items: ReactNode[] }) {
	return (
		<ul className="grid gap-2.5 text-quiet">
			{items.map((item, i) => <li key={i} className="relative pl-6 before:absolute before:top-[0.62em] before:left-0 before:size-2 before:rounded-full before:bg-accent before:content-['']">{item}</li>)}
		</ul>
	);
}
