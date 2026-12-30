import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { QUESTIONS } from './constants/questions';
import { GITHUB_URL, LINKS, PLAYER_DOWNLOADS, VERSION } from './constants/site';

export const render = () => renderToString(<StrictMode><App /></StrictMode>);

/** What search engines read besides the words: what this is, and the questions with their answers. */
export const describe = (address: string) => ({
	'@context': 'https://schema.org',
	'@graph': [
		{ '@type': 'WebSite', '@id': `${address}/#site`, url: `${address}/`, name: 'Phylum', alternateName: ['Phylum Darkspore', 'Darkspore Phylum'], inLanguage: 'en', about: { '@type': 'VideoGame', name: 'Darkspore' } },
		{
			'@type': 'SoftwareApplication', name: 'Phylum', url: `${address}/`, applicationCategory: 'GameApplication', operatingSystem: 'Windows 10, Windows 11, Linux', softwareVersion: VERSION,
			description: 'A launcher and server that make Darkspore playable again, alone or with friends.', image: `${address}/og.png`, downloadUrl: PLAYER_DOWNLOADS.map(({ href }) => href), sameAs: [GITHUB_URL, LINKS.DISCORD],
			license: 'https://www.gnu.org/licenses/gpl-3.0.html', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
		},
		{ '@type': 'FAQPage', '@id': `${address}/#questions`, mainEntity: QUESTIONS.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) },
	],
});
