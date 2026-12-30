import type { ComponentProps } from 'react';

export default function TextLink(props: Omit<ComponentProps<'a'>, 'className'>) {
	return <a {...props} className="font-semibold text-accent-text underline decoration-edge underline-offset-4 hover:decoration-accent" />;
}
