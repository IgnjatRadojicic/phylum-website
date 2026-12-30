// Asks GitHub for the newest release and writes it to src/constants/release.json. Runs before "npm run dev" and "npm run build".
// If GitHub does not answer, the build fails on purpose, and the site that is online stays as it is.
import { writeFileSync } from 'node:fs';

const RELEASES = 'https://github.com/IgnjatRadojicic/Phylum/releases';
const PATIENCE = 20_000;

const filesOf = version => ({
	setup: 'PhylumLauncher-win-Setup.exe',
	portable: 'PhylumLauncher-win-Portable.zip',
	appImage: 'PhylumLauncher.AppImage',
	hostZip: `phylum-server-${version}.zip`,
	hostTar: `phylum-server-${version}.tar.gz`,
	checksums: 'checksums.txt',
});

const ask = (url, options) => fetch(url, { ...options, signal: AbortSignal.timeout(PATIENCE) });

/** The size of a file in bytes, or null if the release does not have it. */
async function sizeOf(url) {
	const answer = await ask(url, { method: 'HEAD' });
	if (answer.status === 404) return null;
	const size = Number(answer.headers.get('content-length'));
	if (!answer.ok || !size) throw new Error(`GitHub answers ${answer.status} for ${url}`);
	return size;
}

async function read(version) {
	const files = {};
	await Promise.all(Object.entries(filesOf(version)).map(async ([key, name]) => {
		const href = `${RELEASES}/download/v${version}/${name}`;
		files[key] = { href, bytes: await sizeOf(href) };
	}));
	return files;
}

// The feed has no limit on how often it is asked, unlike GitHub's API. Drafts are not in it, pre-releases are
const feed = await ask(`${RELEASES}.atom`);
if (!feed.ok) throw new Error(`GitHub answers ${feed.status} for the list of releases`);
const versions = [...(await feed.text()).matchAll(/<id>tag:github\.com,2008:Repository\/\d+\/v(\d+\.\d+\.\d+)<\/id>/g)].map(([, version]) => version);

let release = null;
for (const version of versions) {
	const files = await read(version);
	const missing = Object.values(files).filter(({ bytes }) => bytes === null);
	if (missing.length === 0) {
		// What GitHub calls the latest is never a pre-release
		const latest = await ask(`${RELEASES}/latest`, { method: 'HEAD' });
		release = { version, isTest: !latest.url.endsWith(`/v${version}`), files };
		break;
	}
	console.warn(`Version ${version} is left out, because it does not have ${missing.map(({ href }) => href.split('/').at(-1)).join(', ')}`);
}
if (!release) throw new Error('No release has all files');
writeFileSync(new URL('../src/constants/release.json', import.meta.url), `${JSON.stringify(release, null, '\t')}\n`);
console.log(`The newest release is ${release.version}${release.isTest ? ', a pre-release' : ''}`);
