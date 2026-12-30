import type { ReactNode } from 'react';

interface CardProps {
	title?: string;
	children: ReactNode;
	className?: string;
}

export default function Card({ title, children, className = '' }: CardProps) {
	return (
		<div className={`rounded-md border border-line bg-side/90 p-6 min-[700px]:p-7 ${className}`}>
			{title && <h3 className="mb-4 text-xl font-bold">{title}</h3>}
			{children}
		</div>
	);
}
