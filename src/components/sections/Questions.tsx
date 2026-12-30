import { QUESTIONS } from '../../constants/questions';
import Section from '../ui/Section';
import TextLink from '../ui/TextLink';

/** The answers are in the page while they are closed, so search engines and the browser's own search find them. */
export default function Questions() {
	return (
		<Section id="questions" title="Questions about Darkspore and Phylum">
			<div className="border-t border-edge">
				{QUESTIONS.map(({ question, answer, links }) => (
					<details key={question} className="group border-b border-edge">
						<summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
							<h3 className="text-lg font-bold">{question}</h3>
							<span aria-hidden className="relative size-4 shrink-0 text-accent before:absolute before:top-[7px] before:left-0 before:h-0.5 before:w-4 before:bg-current before:content-[''] after:absolute after:top-0 after:left-[7px] after:h-4 after:w-0.5 after:bg-current after:transition-transform after:content-[''] group-open:after:scale-y-0" />
						</summary>
						<div className="max-w-[46rem] pb-6 text-quiet">
							<p>{answer}</p>
							{links && <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2">{links.map(({ label, href }) => <TextLink key={href} href={href}>{label}</TextLink>)}</p>}
						</div>
					</details>
				))}
			</div>
		</Section>
	);
}
