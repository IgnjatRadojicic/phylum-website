import { QUESTIONS } from '../../constants/questions';
import Section from '../ui/Section';

export default function Questions() {
	return (
		<Section id="questions" title="Questions about Darkspore and Phylum">
			<div className="grid gap-x-10 gap-y-9 min-[800px]:grid-cols-2">
				{QUESTIONS.map(({ question, answer }) => (
					<div key={question}>
						<h3 className="mb-2 text-lg font-bold">{question}</h3>
						<p className="text-quiet">{answer}</p>
					</div>
				))}
			</div>
		</Section>
	);
}
