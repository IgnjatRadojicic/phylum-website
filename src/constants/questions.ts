import { LINKS } from './site';

interface Question {
	question: string;
	/** Also given to search engines as it stands here, so it is plain text. */
	answer: string;
	/** Where to read on. */
	links?: { label: string; href: string }[];
}

export const QUESTIONS: Question[] = [
	{
		question: 'Can you still play Darkspore?',
		answer: 'Yes, with Phylum. EA closed the official servers in 2016, and the game does not start a single level without one. Phylum brings a server that runs on your own computer, so you can play the campaign again, alone or with friends.',
	},
	{
		question: 'Do I need to own Darkspore?',
		answer: 'You need your own copy of the game from Steam. The free demo is enough, because its files already hold the whole game. The game itself is not part of Phylum, which reads what it needs from your copy and helps you install the demo if you do not have it yet.',
	},
	{
		question: 'Is Phylum free?',
		answer: 'Yes. It is a fan project under the GNU GPL, so you can read, change and share the code. There is nothing to buy and no account to make.',
	},
	{
		question: 'Can I play Darkspore with friends?',
		answer: 'Yes. You open your own game with one click and send your friends a code, or all of you join a server that is always on. Everybody needs the same version of Phylum. This part is still new, so expect a few rough edges.',
	},
	{
		question: 'Does Darkspore run on Linux?',
		answer: 'Yes. Phylum starts the game through Proton Experimental, which you install in Steam. We develop and test it on Linux ourselves.',
	},
	{
		question: 'Why did Darkspore shut down?',
		answer: 'EA switched off the servers on March 1, 2016, five years after the game came out. Darkspore keeps its heroes, items and progress on a server even when you play alone, so the whole game went dark that day.',
	},
	{
		question: 'Do my old heroes come back?',
		answer: 'No. They were stored on EA\'s servers and are gone, so you begin a new campaign. Your new progress is saved on your own computer, and you can export it to a file.',
	},
	{
		question: 'Is there a version for ARM or a .deb package?',
		answer: 'Not at the moment. The AppImage runs on Debian, Ubuntu and other distributions without a package. Darkspore itself is a program for Intel and AMD processors, so Phylum needs one of those as well.',
	},
	{
		question: 'How do I know that the download is safe?',
		answer: 'GitHub builds every file from our public code and keeps a proof of where it came from, which you can check yourself. The release page has the checksums and explains how. Windows warns you all the same, because we have not signed the setup with a certificate yet.',
		links: [{ label: 'Release page', href: LINKS.RELEASE }, { label: 'Checksums', href: LINKS.CHECKSUMS }],
	},
	{
		question: 'What do I do if something breaks?',
		answer: 'Open Settings in Phylum, click Save logs, and add that file to a bug report on GitHub. Your user name, computer name, passwords and internet addresses are taken out of it. If you only need a quick answer, ask us on Discord.',
		links: [{ label: 'Report a bug', href: LINKS.ISSUES }, { label: 'Ask on Discord', href: LINKS.DISCORD }],
	},
];
