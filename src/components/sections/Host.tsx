import panel from '../../assets/server-panel.webp';
import { LINKS } from '../../constants/site';
import ButtonLink from '../ui/ButtonLink';
import Card from '../ui/Card';
import PlainList from '../ui/PlainList';
import Section from '../ui/Section';
import Steps from '../ui/Steps';
import TextLink from '../ui/TextLink';

export default function Host() {
	return (
		<Section id="host" title="Host your own Darkspore server" intro="For a few friends, the Open to friends button in the launcher is enough. If you want a server that is always on, with accounts and rules of its own, you can run one on a rented computer.">
			<div className="grid items-start gap-5 min-[900px]:grid-cols-[1.45fr_1fr]">
				<Card>
					<Steps steps={[
						{ title: 'Install Phylum and Darkspore at home', text: 'The server needs parts of the game, and they have to come from your own copy. So you start on the computer where you play.' },
						{ title: 'Download the server package there', text: (
							<div className="mt-3 mb-1 flex flex-wrap gap-3">
								<ButtonLink href={LINKS.HOST_WINDOWS} variant="primary">Package for Windows</ButtonLink>
								<ButtonLink href={LINKS.HOST_LINUX}>Package for Linux</ButtonLink>
							</div>
						) },
						{ title: 'Unpack it and start the setup', text: <>On Windows, double-click <code className="font-mono text-[15px] text-ink">setup.cmd</code>. On Linux, run <code className="font-mono text-[15px] text-ink">./setup.sh</code>. Then type how you sign in to your server, for example <code className="font-mono text-[15px] text-ink">root@203.0.113.7</code>.</> },
						{ title: 'Answer four questions', text: 'The setup asks for the name, the address, who may join and how many fleets you want. A fleet is a group of up to 16 players who can meet each other. The setup installs Docker if it is missing, copies what the server needs and starts everything.' },
						{ title: 'Open the port and tell your players', text: 'Open UDP port 42200 in the firewall of your provider. Your players click Add server in Phylum and type the address that the setup shows you at the end.' },
					]} />
				</Card>
				<div className="grid gap-5">
					<Card title="What you need"><PlainList items={['A computer with 64-bit Linux on an Intel or AMD processor that is always on', 'About 4 GB of memory for a first fleet, and more for each further one', 'A way to sign in to it with SSH', 'One open port, UDP 42200']} /></Card>
					<Card title="Your server stays yours">
						<p className="text-quiet">You look after it in your browser, where you see who plays, change the rules of the game, make backups and give your moderators their own access. The <TextLink href={LINKS.HOSTING_GUIDE}>hosting guide</TextLink> explains every setting.</p>
					</Card>
				</div>
			</div>
			<figure className="mt-5 overflow-hidden rounded-md border border-line bg-side">
				<img src={panel} alt="The game rules in the web panel of a Darkspore server: experience, DNA, items and enemies, for all fleets or one" width={1345} height={858} loading="lazy" className="w-full" />
				<figcaption className="border-t border-line px-6 py-3 text-[15px] text-quiet">The game rules in the panel, for all fleets or for a single one.</figcaption>
			</figure>
		</Section>
	);
}
