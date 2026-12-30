import logo from '../../assets/phylum-logo-small.webp';
import { GITHUB_URL, LINKS, SECTIONS } from '../../constants/site';

const PROJECT = [
	{ label: 'Code on GitHub', href: GITHUB_URL },
	{ label: 'Report a bug', href: LINKS.ISSUES },
	{ label: 'Help us build it', href: LINKS.CONTRIBUTING },
	{ label: 'Credits', href: LINKS.CREDITS },
	{ label: 'License (GNU GPL)', href: LINKS.LICENSE },
	...LINKS.DISCORD ? [{ label: 'Discord', href: LINKS.DISCORD }] : [],
];

function Links({ title, links }: { title: string; links: { label: string; href: string }[] }) {
	return (
		<nav aria-label={title}>
			<h2 className="mb-3 font-bold">{title}</h2>
			<ul className="grid gap-1.5">{links.map(({ label, href }) => <li key={label}><a href={href} className="text-quiet hover:text-ink">{label}</a></li>)}</ul>
		</nav>
	);
}

export default function Footer() {
	return (
		<footer className="border-t border-line bg-[#070d13]/95">
			<div className="mx-auto grid max-w-[1120px] gap-10 px-6 py-14 text-[15px] min-[760px]:grid-cols-[2fr_1fr_1fr]">
				<div>
					<div className="flex items-center gap-3"><img src={logo} alt="" width={48} height={48} /><span className="font-title text-xl">PHYLUM</span></div>
					<p className="mt-4 max-w-md text-quiet">Phylum is a fan project that keeps Darkspore playable. It is not affiliated with EA or Maxis, contains none of their files, and needs your own copy of the game. Darkspore is a trademark of Electronic Arts.</p>
				</div>
				<Links title="On this page" links={SECTIONS.map(({ id, label }) => ({ label, href: `#${id}` }))} />
				<Links title="The project" links={PROJECT} />
			</div>
		</footer>
	);
}
