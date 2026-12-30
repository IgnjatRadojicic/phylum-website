import phylumLogo from '../../assets/phylum-logo.webp';
import recapLogo from '../../assets/recap-logo.webp';
import { LINKS } from '../../constants/site';
import Section from '../ui/Section';
import TextLink from '../ui/TextLink';

function Heart() {
	return (
		<svg viewBox="0 0 48 44" role="img" aria-label="loves" className="w-12 shrink-0 min-[700px]:w-18">
			<defs><linearGradient id="heart" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5b86c9" /><stop offset="1" stopColor="#a6ec2a" /></linearGradient></defs>
			<path fill="url(#heart)" d="M24 43 5.2 24.6C.3 19.700-.4 12 4 6.900 8.900 1.300 17.400 1.100 22.500 6.500L24 8.100l1.500-1.600C30.600 1.100 39.100 1.300 44 6.900c4.400 5.100 3.700 12.800-1.200 17.700Z" />
		</svg>
	);
}

export default function Story() {
	return (
		<Section id="story" title="How we started" intro="Phylum grew out of ReCap, short for Resurrection Capsule, the project that kept Darkspore alive for years before us.">
			<div className="grid items-center gap-12 min-[900px]:grid-cols-[1fr_1.15fr]">
				<div className="flex items-center justify-center gap-5 min-[700px]:gap-8">
					<a href={LINKS.RECAP} className="w-[36%] max-w-44"><img src={recapLogo} alt="The logo of ReCap, the Resurrection Capsule project" width={400} height={400} loading="lazy" className="w-full" /></a>
					<Heart />
					<img src={phylumLogo} alt="The Phylum logo" width={507} height={512} loading="lazy" className="w-[42%] max-w-52" />
				</div>
				<div className="grid gap-5 text-[#c3d2da]">
					<p>The people of ReCap spent years finding out how Darkspore talks to its servers. They rebuilt the login, moved their own server from Python to C++, and held a community together long after the official one had closed.</p>
					<p>We began with a copy of their work. From there we rebuilt the server around the scripts that lie in the game's own files, so that heroes and enemies behave as they used to, and then we made a launcher so that you do not have to set anything up by hand.</p>
					<p>Without ReCap there would be no Phylum, which is why their names and the full history of their code stay in our repository. You can visit <TextLink href={LINKS.RECAP}>ReCap on GitHub</TextLink> and read our <TextLink href={LINKS.CREDITS}>credits</TextLink>.</p>
				</div>
			</div>
		</Section>
	);
}
