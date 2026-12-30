/** All that changes with a new version or a new address stands here. */
export const VERSION = '0.1.17';

export const GITHUB_URL = 'https://github.com/IgnjatRadojicic/Phylum';

const DOWNLOADS = `${GITHUB_URL}/releases/download/v${VERSION}`;

export const LINKS = {
	WINDOWS: `${DOWNLOADS}/PhylumLauncher-win-Setup.exe`,
	LINUX: `${DOWNLOADS}/PhylumLauncher.AppImage`,
	HOST_WINDOWS: `${DOWNLOADS}/phylum-server-${VERSION}.zip`,
	HOST_LINUX: `${DOWNLOADS}/phylum-server-${VERSION}.tar.gz`,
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
