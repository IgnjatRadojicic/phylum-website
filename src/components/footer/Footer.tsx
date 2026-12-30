import logo from '../../assets/phylum-logo.webp';
import { GITHUB_URL, LINKS } from '../../constants/site';
import { useLoading } from '../../hooks/useLoading';
import { STRAND_ID } from '../spores/SporeField';
import Icon from '../ui/Icon';

const GROUPS = [
	{ title: 'Phylum', links: [{ label: 'Our story', href: '#story' }, { label: 'The goal', href: '#goal' }, { label: 'Credits', href: LINKS.CREDITS }, { label: 'ReCap', href: LINKS.RECAP }] },
	{ title: 'Play', links: [{ label: 'Download', href: '#play' }, { label: 'Host a server', href: '#host' }, { label: 'Hosting guide', href: LINKS.HOSTING_GUIDE }, { label: 'Questions', href: '#questions' }] },
	{ title: 'Community', links: [{ label: 'Discord', href: LINKS.DISCORD }, { label: 'GitHub', href: GITHUB_URL }, { label: 'Report a bug', href: LINKS.ISSUES }, { label: 'Help us build it', href: LINKS.CONTRIBUTING }] },
];

const PLACES = [{ label: 'Our Discord', href: LINKS.DISCORD, icon: 'discord' }, { label: 'Our code on GitHub', href: GITHUB_URL, icon: 'github' }] as const;

export default function Footer() {
	const [strand, loaded] = useLoading<HTMLDivElement>();
	const percent = Math.floor(loaded * 100);
	return (
		<footer className="relative mt-10 overflow-x-clip pt-20">
			<div aria-hidden className="absolute inset-0 -z-30 bg-linear-to-b from-transparent via-[#0a1a22] via-25% to-[#0b2028]" />
			<div className="mx-auto max-w-[1240px] px-6">
				<div className="grid grid-cols-2 gap-x-8 gap-y-12 min-[900px]:grid-cols-[2.1fr_1fr_1fr_1fr]">
					<div className="col-span-2 min-[900px]:col-span-1">
						<p className="flex items-center gap-3.5 font-title text-2xl"><img src={logo} alt="" width={507} height={512} loading="lazy" className="w-14" />Phylum</p>
						<p className="mt-5 max-w-[22rem] text-quiet">A launcher and a server that bring Darkspore back, made by people who still miss it.</p>
						<ul className="mt-6 flex gap-3">
							{PLACES.map(({ label, href, icon }) => (
								<li key={label}><a href={href} aria-label={label} className="grid size-11 place-items-center rounded border border-edge bg-button text-quiet transition-colors hover:border-accent hover:text-accent"><Icon name={icon} size={22} /></a></li>
							))}
						</ul>
					</div>
					{GROUPS.map(({ title, links }) => (
						<nav key={title} aria-label={title}>
							<h2 className="mb-5 text-sm font-bold tracking-[0.14em] uppercase">{title}</h2>
							<ul className="grid gap-3.5">{links.map(({ label, href }) => <li key={label}><a href={href} className="text-quiet transition-colors hover:text-accent">{label}</a></li>)}</ul>
						</nav>
					))}
				</div>
				{/* The spores of the page gather here */}
				<div id={STRAND_ID} ref={strand} data-loaded={loaded} aria-hidden className="my-14 h-36 min-[900px]:my-16 min-[900px]:h-56" />
				<div className="flex flex-col gap-4 border-t border-line py-7 text-sm text-quiet min-[900px]:flex-row min-[900px]:items-center min-[900px]:justify-between">
					<p>A fan project, not affiliated with EA or Maxis. You need your own copy of the game. Darkspore is a trademark of Electronic Arts.</p>
					<p aria-hidden className="shrink-0 font-title text-[13px] text-accent tabular-nums">{percent < 100 ? `E-DNA loading ${percent}%` : 'E-DNA restored'}</p>
				</div>
			</div>
		</footer>
	);
}
