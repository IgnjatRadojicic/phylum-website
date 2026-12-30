import type { ComponentProps } from 'react';

const VARIANTS = {
	primary: 'border-accent bg-accent text-on-accent hover:border-accent-light hover:bg-accent-light',
	secondary: 'border-edge bg-button text-ink hover:border-[#5b7788] hover:bg-raised',
};

interface ButtonLinkProps extends Omit<ComponentProps<'a'>, 'className'> {
	variant?: keyof typeof VARIANTS;
	isLarge?: boolean;
}

export default function ButtonLink({ variant = 'secondary', isLarge = false, ...rest }: ButtonLinkProps) {
	return <a {...rest} className={`inline-flex items-center justify-center gap-3 rounded border text-center font-semibold transition-colors ${isLarge ? 'min-h-14 px-8 text-lg' : 'min-h-11 px-5 text-base'} ${VARIANTS[variant]}`} />;
}
