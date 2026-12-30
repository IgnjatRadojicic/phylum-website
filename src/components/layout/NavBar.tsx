import { useState } from 'react';
import { GITHUB_URL, LINKS, SECTIONS } from '../../constants/site';
import { useActiveSection } from '../../hooks/useActiveSection';
import Icon from '../ui/Icon';

const LINK = 'flex h-full items-center border-b-2 px-3 text-[15px] min-[900px]:px-3.5 font-semibold whitespace-nowrap transition-colors';

export default function NavBar() {
	const active = useActiveSection();
	const [isOpen, setIsOpen] = useState(false);
	return (
		<header className="sticky top-0 z-10 border-b border-line bg-ground/92 backdrop-blur-sm">
			<nav aria-label="Main" className="mx-auto max-w-[1120px] px-3">
				<button type="button" aria-expanded={isOpen} aria-controls="menu" onClick={() => setIsOpen(!isOpen)} className="mx-auto flex h-14 cursor-pointer items-center gap-3 px-4 font-semibold min-[760px]:hidden">
					<span aria-hidden className="grid gap-1">{[0, 1, 2].map(i => <span key={i} className="h-0.5 w-5 bg-ink" />)}</span>
					Menu
				</button>
				<ul id="menu" className={`${isOpen ? 'grid' : 'hidden'} justify-items-center pb-3 min-[760px]:flex min-[760px]:h-15 min-[760px]:justify-center min-[760px]:pb-0`}>
					{SECTIONS.map(({ id, label }) => (
						<li key={id} className="h-11 min-[760px]:h-full">
							<a href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setIsOpen(false)}
								className={`${LINK} ${active === id ? 'border-accent text-ink' : 'border-transparent text-quiet hover:text-ink'}`}>{label}</a>
						</li>
					))}
					<li className="h-11 min-[760px]:h-full"><a href={LINKS.DISCORD} className={`${LINK} gap-2 border-transparent text-quiet hover:text-ink`}><Icon name="discord" size={18} />Discord</a></li>
					<li className="h-11 min-[760px]:h-full"><a href={GITHUB_URL} className={`${LINK} gap-2 border-transparent text-quiet hover:text-ink`}><Icon name="github" size={18} />GitHub</a></li>
				</ul>
			</nav>
		</header>
	);
}
