import type { IconName } from '../components/ui/Icon';

/** All that changes with a new version or a new address stands here. */
export const VERSION = '0.1.17';

export const GITHUB_URL = 'https://github.com/IgnjatRadojicic/Phylum';

const DOWNLOADS = `${GITHUB_URL}/releases/download/v${VERSION}`;

export interface Download {
	title: string;
	details: string;
	icon: IconName;
	href: string;
	/** The one that most people should take. */
	isUsual?: boolean;
}

export const PLAYER_DOWNLOADS: Download[] = [
	{ title: 'Windows', details: 'Setup, 66 MB. Best for most', icon: 'windows', href: `${DOWNLOADS}/PhylumLauncher-win-Setup.exe`, isUsual: true },
	{ title: 'Windows portable', details: 'ZIP, 59 MB. Nothing to install', icon: 'windows', href: `${DOWNLOADS}/PhylumLauncher-win-Portable.zip` },
	{ title: 'Linux', details: 'AppImage, 60 MB. For all distributions', icon: 'linux', href: `${DOWNLOADS}/PhylumLauncher.AppImage` },
];

export const HOST_DOWNLOADS: Download[] = [
	{ title: 'Package for Windows', details: 'ZIP, with setup.cmd', icon: 'windows', href: `${DOWNLOADS}/phylum-server-${VERSION}.zip`, isUsual: true },
	{ title: 'Package for Linux', details: 'tar.gz, with setup.sh', icon: 'linux', href: `${DOWNLOADS}/phylum-server-${VERSION}.tar.gz` },
];

export const LINKS = {
	CHECKSUMS: `${DOWNLOADS}/checksums.txt`,
	RELEASE: `${GITHUB_URL}/releases/tag/v${VERSION}`,
	ISSUES: `${GITHUB_URL}/issues`,
	HOSTING_GUIDE: `${GITHUB_URL}/blob/main/docs/hosting.md`,
	CONTRIBUTING: `${GITHUB_URL}/blob/main/CONTRIBUTING.md`,
	CREDITS: `${GITHUB_URL}#credits`,
	LICENSE: `${GITHUB_URL}/blob/main/LICENSE`,
	RECAP: 'https://github.com/Resurrection-Capsule/Resurrection-Capsule',
	/** Null: it is left out. */
	DISCORD: null as string | null,
} as const;

export const SECTIONS = [
	{ id: 'home', label: 'Home' },
	{ id: 'story', label: 'Our story' },
	{ id: 'goal', label: 'The goal' },
	{ id: 'play', label: 'Play' },
	{ id: 'host', label: 'Host a server' },
	{ id: 'questions', label: 'Questions' },
] as const;

export type SectionId = typeof SECTIONS[number]['id'];
