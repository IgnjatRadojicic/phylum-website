import logo from '../../assets/phylum-logo.webp';
import { GITHUB_URL, LINKS, SECTIONS, type SectionId } from '../../constants/site';
import Helix from '../dna/Helix';
import ButtonLink from '../ui/ButtonLink';
import Icon from '../ui/Icon';
import SporeMark from '../ui/SporeMark';

const section = (id: SectionId) => ({ label: SECTIONS.find(one => one.id === id)?.label ?? id, href: `#${id}` });

const GROUPS = [
	{ title: 'Get going', links: [{ label: 'Download Phylum', href: '#play' }, section('host'), { label: 'Hosting guide', href: LINKS.HOSTING_GUIDE }] },
	{ title: 'About us', links: [section('story'), section('goal'), { label: 'Credits', href: LINKS.CREDITS }, { label: 'ReCap', href: LINKS.RECAP }] },
	{ title: 'Get help', links: [section('questions'), { label: 'Report a bug', href: LINKS.ISSUES }, { label: 'Discord', href: LINKS.DISCORD }] },
	{ title: 'Join in', links: [{ label: 'Code on GitHub', href: GITHUB_URL }, { label: 'Help us build it', href: LINKS.CONTRIBUTING }, { label: 'License (GNU GPL)', href: LINKS.LICENSE }] },
];

export default function Footer() {
	return (
		<footer className="bg-linear-to-b from-transparent via-[#070d13] via-30% to-[#04080c] pt-10">
			<div className="mx-auto max-w-[1240px] px-6">
				<div className="grid items-center gap-10 min-[900px]:grid-cols-[auto_1fr_auto] min-[900px]:gap-14">
					<img src={logo} alt="" width={507} height={512} loading="lazy" className="w-32 min-[900px]:w-44" />
					<div className="max-w-xl">
						<h2 className="font-title text-2xl leading-tight min-[700px]:text-3xl">Come and find us</h2>
						<p className="mt-3 text-lg text-quiet">New test versions are announced on our Discord first. You can also ask for help there, tell us what you remember of the old game, or look for people to play with.</p>
					</div>
					<ButtonLink href={LINKS.DISCORD} variant="primary" isLarge><Icon name="discord" size={26} />Join our Discord</ButtonLink>
				</div>
				<div className="mt-20 grid grid-cols-2 gap-x-8 gap-y-12 min-[900px]:grid-cols-4">
					{GROUPS.map(({ title, links }, i) => (
						<nav key={title} aria-label={title}>
							<div className="mb-4 flex items-center gap-3">
								<SporeMark size={22} turn={i * 97} />
								<h2 className="font-title text-[15px]">{title}</h2>
							</div>
							{/* The links hang on a strand below their spore */}
							<ul className="ml-[10px] grid gap-2.5 border-l border-accent/30 pl-6">
								{links.map(({ label, href }) => (
									<li key={label} className="relative before:absolute before:top-[0.85em] before:-left-6 before:h-px before:w-3.5 before:bg-accent/30 before:content-['']">
										<a href={href} className="text-quiet transition-colors hover:text-accent">{label}</a>
									</li>
								))}
							</ul>
						</nav>
					))}
				</div>
			</div>
			<div className="mt-16"><Helix /></div>
			<p className="mx-auto max-w-3xl px-6 pt-10 pb-10 text-center text-sm text-quiet">Phylum is a fan project that keeps Darkspore playable. It is not affiliated with EA or Maxis, and it needs your own copy of the game. Darkspore is a trademark of Electronic Arts.</p>
		</footer>
	);
}
