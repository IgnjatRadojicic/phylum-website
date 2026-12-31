import logo from '../../assets/phylum-logo.webp';
import { IS_TEST, VERSION } from '../../constants/site';
import { LOGO_ID } from '../spores/SporeField';
import ButtonLink from '../ui/ButtonLink';
import SporeMark from '../ui/SporeMark';

export default function Hero() {
	return (
		<section id="home" aria-labelledby="home-title" className="relative min-h-[calc(100svh-57px)]">
			<div aria-hidden className="sky absolute inset-0 -z-20" />
			<div className="mx-auto grid min-h-[inherit] max-w-[1240px] items-center gap-10 px-6 py-14 min-[900px]:grid-cols-[1.05fr_1fr] min-[900px]:py-10">
				<div className="max-w-xl">
					<p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-edge bg-button/80 py-1.5 pr-4 pl-3 text-[15px] font-semibold">
						<SporeMark />
						Not affiliated with EA or Maxis
					</p>
					<h1 id="home-title">
						<span className="block font-title text-[34px] leading-[1.15] min-[700px]:text-[52px]">Welcome to Phylum</span>
						<span className="mt-4 block text-xl font-semibold text-accent min-[700px]:text-2xl">Play Darkspore again, alone or with friends</span>
					</h1>
					<p className="mt-6 text-lg text-[#c3d2da] min-[700px]:text-[19px]">Darkspore closed in 2016, and because the game needs its servers even when you play alone, it could not be played any more. We bring it back with a launcher and a server of our own, which run on your computer and stay as close to the original as we can get.</p>
					<div className="mt-9 flex flex-wrap gap-4">
						<ButtonLink href="#play" variant="primary" isLarge>{IS_TEST ? 'Play the pre-release' : 'Play Phylum'}</ButtonLink>
						<ButtonLink href="#host" isLarge>Host a server</ButtonLink>
					</div>
					<p className="mt-5 text-[15px] text-quiet">Free and open source. Version {VERSION} for Windows and Linux.</p>
				</div>
				<img id={LOGO_ID} src={logo} alt="The Phylum logo: a blue cell and green spores held by dark, thorny branches" width={507} height={512} fetchPriority="high" className="mx-auto w-full max-w-[300px] min-[900px]:max-w-[460px]" />
			</div>
		</section>
	);
}
