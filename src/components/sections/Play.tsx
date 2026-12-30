import { LINKS, VERSION } from '../../constants/site';
import ButtonLink from '../ui/ButtonLink';
import Card from '../ui/Card';
import PlainList from '../ui/PlainList';
import Section from '../ui/Section';
import Steps from '../ui/Steps';
import TextLink from '../ui/TextLink';

export default function Play() {
	return (
		<Section id="play" title="How to play Darkspore again" intro={`You can play the pre-release today. Version ${VERSION} is a test version, so expect bugs and tell us about them.`}>
			<div className="grid items-start gap-5 min-[900px]:grid-cols-[1.45fr_1fr]">
				<Card>
					<Steps steps={[
						{ title: 'Download the launcher', text: (
							<div className="mt-3 mb-1 flex flex-wrap gap-3">
								<ButtonLink href={LINKS.WINDOWS} variant="primary">Download for Windows</ButtonLink>
								<ButtonLink href={LINKS.LINUX}>Download for Linux</ButtonLink>
							</div>
						) },
						{ title: 'Open it', text: <>On Windows, a blue window says that it does not know the publisher, because we have not signed the file yet. Click <b className="text-ink">More info</b> and then <b className="text-ink">Run anyway</b>. On Linux, make the AppImage executable first.</> },
						{ title: 'Let it find Darkspore', text: 'Phylum looks for the game in your Steam library. If it is not there, Phylum opens the free demo in Steam for you, which is about 6 GB. The first start takes a minute, because Phylum reads what the server needs from your game.' },
						{ title: 'Press Play', text: 'Phylum starts the server and the game and signs you in by itself. If you see a login form, just wait a moment.' },
						{ title: 'Bring your friends', text: <>Click <b className="text-ink">Open to friends</b> and send them the code. In the game, open the Social window on the ship and invite them to your party. All of you need the same version of Phylum.</> },
					]} />
				</Card>
				<div className="grid gap-5">
					<Card title="What you need"><PlainList items={['64-bit Windows 10 or 11, or Linux with Steam and Proton Experimental', 'Darkspore from Steam, where the free demo is enough because it holds the whole game', 'About 7 GB of free space, most of it for the game']} /></Card>
					<Card title="If something breaks">
						<p className="text-quiet">Open Settings in Phylum, click Save logs, and add that file to a <TextLink href={LINKS.ISSUES}>bug report on GitHub</TextLink>. Your user name, computer name, passwords and internet addresses are taken out of it.</p>
					</Card>
					<Card title="Is the file the real one?">
						<p className="text-quiet">GitHub builds every file from our public code and keeps a proof of it. The <TextLink href={LINKS.RELEASE}>release page</TextLink> has the checksums and explains how to check them.</p>
					</Card>
				</div>
			</div>
		</Section>
	);
}
