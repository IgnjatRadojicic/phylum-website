import SporeMark, { type SporeState } from './SporeMark';

interface PlainListProps {
	items: string[];
	state?: SporeState;
}

export default function PlainList({ items, state }: PlainListProps) {
	return (
		<ul className="grid gap-3 text-quiet">
			{items.map((item, i) => (
				<li key={item} className="grid grid-cols-[1rem_1fr] gap-x-3.5">
					<span className="pt-[0.42em]"><SporeMark state={state} turn={i * 83} /></span>
					{item}
				</li>
			))}
		</ul>
	);
}
