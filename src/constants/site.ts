import type { IconName } from '../components/ui/Icon';
import release from './release.json';

/** The newest release on GitHub, which scripts/release.mjs looks up for each build. */
export const { version: VERSION, isTest: IS_TEST } = release;

export const GITHUB_URL = 'https://github.com/IgnjatRadojicic/Phylum';

const { setup, portable, appImage, hostZip, hostTar, checksums } = release.files;

/** Counted as GitHub and Windows do. */
const megabytes = ({ bytes }: { bytes: number }) => `${Math.round(bytes / 2 ** 20)} MB`;

export interface Download {
	title: string;
	details: string;
	icon: IconName;
	href: string;
	/** The one that most people should take. */
	isUsual?: boolean;
}

export const PLAYER_DOWNLOADS: Download[] = [
	{ title: 'Windows', details: `Setup, ${megabytes(setup)}. Best for most`, icon: 'windows', href: setup.href, isUsual: true },
	{ title: 'Windows portable', details: `ZIP, ${megabytes(portable)}. Nothing to install`, icon: 'windows', href: portable.href },
	{ title: 'Linux', details: `AppImage, ${megabytes(appImage)}. For all distributions`, icon: 'linux', href: appImage.href },
];

export const HOST_DOWNLOADS: Download[] = [
	{ title: 'Package for Windows', details: 'ZIP, with setup.cmd', icon: 'windows', href: hostZip.href, isUsual: true },
	{ title: 'Package for Linux', details: 'tar.gz, with setup.sh', icon: 'linux', href: hostTar.href },
];

export const LINKS = {
	CHECKSUMS: checksums.href,
	RELEASE: `${GITHUB_URL}/releases/tag/v${VERSION}`,
	ISSUES: `${GITHUB_URL}/issues`,
	HOSTING_GUIDE: `${GITHUB_URL}/blob/main/docs/hosting.md`,
	CONTRIBUTING: `${GITHUB_URL}/blob/main/CONTRIBUTING.md`,
	CREDITS: `${GITHUB_URL}#credits`,
	LICENSE: `${GITHUB_URL}/blob/main/LICENSE`,
	RECAP: 'https://github.com/Resurrection-Capsule/Resurrection-Capsule',
	DISCORD: 'https://discord.gg/q3xqKURcsz',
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
