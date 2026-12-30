import Column from '../ui/Column';
import PlainList from '../ui/PlainList';
import Section from '../ui/Section';

export default function Goal() {
	return (
		<Section id="goal" title="Bringing Darkspore back" intro="Our goal is a Darkspore that plays the way it did on EA's servers, with the same fights, enemies, bosses and loot.">
			<div className="mb-14 grid gap-5 text-[#c3d2da] min-[900px]:grid-cols-2 min-[900px]:gap-10">
				<p>The abilities of all heroes, the effects and the objectives are scripts inside the game's own files, and our server runs those scripts unchanged. The numbers come from there as well, so most of what you see in a fight is still the original at work.</p>
				<p>Some rules were only ever on EA's servers and are gone. We work those out from old gameplay videos and from what players remember, and we mark them as approximate until we find something better.</p>
			</div>
			<div className="grid gap-x-8 gap-y-12 min-[760px]:grid-cols-3">
				<Column title="Works now"><PlainList items={['The tutorial and the campaign', 'All 25 heroes with their four variants', 'The ship with the hero editor, the shop and upgrades', 'Your progress, saved on your own computer']} /></Column>
				<Column title="In testing" state="growing"><PlainList state="growing" items={['Co-op with friends', 'PvP, also against bots', 'Public servers with accounts of their own', 'The later rounds of planets']} /></Column>
				<Column title="Still missing" state="empty"><PlainList state="empty" items={['A list of public servers in the launcher', 'Special effects that some planets have in later rounds', 'Finding other players for a match']} /></Column>
			</div>
		</Section>
	);
}
