import { GITHUB_URL, IS_TEST, LINKS, PLAYER_DOWNLOADS, VERSION } from '../../constants/site';
import Column from '../ui/Column';
import Downloads from '../ui/Downloads';
import PlainList from '../ui/PlainList';
import Section from '../ui/Section';
import Steps from '../ui/Steps';
import TextLink from '../ui/TextLink';

export default function Play() {
	return (
		<Section id="play" title="How to play Darkspore again" intro={IS_TEST ? `You can play the pre-release today. Version ${VERSION} is a test version, so expect bugs and tell us about them.` : `The newest version is ${VERSION}. If you find a bug, please tell us about it.`}>
			<Downloads files={PLAYER_DOWNLOADS} />
			<p className="mt-4 text-[15px] text-quiet">All files are on <TextLink href={LINKS.RELEASE}>GitHub</TextLink>, with their <TextLink href={LINKS.CHECKSUMS}>checksums</TextLink> and the <TextLink href={GITHUB_URL}>code</TextLink> that they are built from.</p>
			<div className="mt-14 grid gap-14 min-[900px]:grid-cols-[1.5fr_1fr]">
				<Steps steps={[
					{ title: 'Open the file', text: <>On Windows, a blue window says that it does not know the publisher, because we have not signed the file yet. Click <b className="text-ink">More info</b> and then <b className="text-ink">Run anyway</b>. On Linux, make the AppImage executable first.</> },
					{ title: 'Let it find Darkspore', text: 'Phylum looks for the game in your Steam library. If it is not there, Phylum opens the free demo in Steam for you, which is about 6 GB. The first start takes a minute, because Phylum reads what the server needs from your game.' },
					{ title: 'Press Play', text: 'Phylum starts the server and the game and signs you in by itself. If you see a login form, just wait a moment.' },
					{ title: 'Bring your friends', text: <>Click <b className="text-ink">Open to friends</b> and send them the code. In the game, open the Social window on the ship and invite them to your party. All of you need the same version of Phylum.</> },
				]} />
				<Column title="What you need"><PlainList items={['64-bit Windows 10 or 11, or Linux with Steam and Proton Experimental', 'Darkspore from Steam, where the free demo is enough because it holds the whole game', 'About 7 GB of free space, most of it for the game', 'For the portable version, Microsoft\'s C++ runtime, which the setup installs for you']} /></Column>
			</div>
		</Section>
	);
}
