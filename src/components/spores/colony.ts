export interface Spore {
	/** Where it belongs on the page, in pixels. */
	homeX: number;
	homeY: number;
	x: number;
	y: number;
	speedX: number;
	speedY: number;
	radius: number;
	seed: number;
	isBlue: boolean;
	opacity: number;
}

/** The size of the page down to the footer, and of its parts that matter for the spores. */
export interface Page {
	width: number;
	height: number;
	heroTop: number;
	heroHeight: number;
	/** The middle of the logo. */
	logoX: number;
	logoY: number;
	logoWidth: number;
}

const CONTENT_WIDTH = 1120;
const WIDE = 900;
const ROOM_AT_THE_LEFT = 1360;

/** In the first section: x and y as shares of it, and the radius for a screen that is 1440 wide. The words stay free. */
const HERO_WIDE = [
	[0.555, 0.20, 26], [0.935, 0.23, 44], [0.60, 0.80, 36], [0.955, 0.70, 60], [0.51, 0.56, 12], [0.845, 0.90, 20], [0.70, 0.115, 14], [0.875, 0.095, 9],
	[0.045, 0.19, 22], [0.022, 0.62, 34], [0.20, 0.90, 16], [0.39, 0.13, 10], [0.41, 0.90, 25], [0.985, 0.44, 15],
] as const;

const HERO_NARROW = [[0.86, 0.085, 19], [0.93, 0.17, 9], [0.94, 0.555, 15], [0.09, 0.70, 14], [0.90, 0.70, 22], [0.07, 0.93, 20], [0.93, 0.90, 12], [0.30, 0.965, 9]] as const;

/** Always the same page for the same screen. */
const chance = (n: number) => { const x = Math.sin(n * 91.7 + 13.1) * 43758.5453; return x - Math.floor(x); };

export function settle({ width, height, heroTop, heroHeight, logoX, logoY, logoWidth }: Page): Spore[] {
	const spores: Spore[] = [];
	function add(homeX: number, homeY: number, radius: number, isBlue = false, opacity = 1) {
		spores.push({ homeX, homeY, x: homeX, y: homeY, speedX: 0, speedY: 0, radius, seed: chance(spores.length + 1), isBlue, opacity });
	}
	const isWide = width >= WIDE;
	const scale = isWide ? Math.min(1.35, Math.max(0.75, width / 1440)) : 1;
	if (isWide) {
		add(logoX, logoY, Math.min(heroHeight * 0.4, logoWidth * 0.66, width * 0.235), true, 0.55);  // Behind the logo
	}
	for (const [x, y, radius] of isWide ? HERO_WIDE : HERO_NARROW) {
		if (isWide && x < 0.1 && width < ROOM_AT_THE_LEFT) continue;  // The words begin at the edge there
		add(x * width, heroTop + y * heroHeight, radius * scale);
	}
	// Further down only beside the words, if there is room
	const margin = (width - CONTENT_WIDTH) / 2;
	if (margin > 70) {
		for (let y = heroTop + heroHeight + 160, i = 0; y < height - 60; y += 190 + chance(i) * 170, ++i) {
			const isLeft = i % 2 === 0;
			const away = margin * (0.15 + chance(i + 40) * 0.55);
			const isBlue = i % 5 === 3;
			add(isLeft ? away : width - away, y, Math.min(margin * 0.42, (isBlue ? 34 : 9) + chance(i + 80) * 34), isBlue, 0.9);
		}
	}
	return spores;
}

export interface Pointer {
	x: number;
	y: number;
	/** How it moved since the last step, in pixels a second. */
	speedX: number;
	speedY: number;
	isThere: boolean;
}

const PULL_HOME = 5.5;
const WATER = 1.9;
const REACH = 95;
const SHOVE = 900;
const CARRY = 5;
const FASTEST = 1100;

/** They drift around their place, give way to the mouse and are carried along by it, and come home slowly. */
export function step(spores: Spore[], pointer: Pointer, seconds: number, time: number) {
	for (const spore of spores) {
		const wander = spore.isBlue ? 7 : 8 + spore.radius * 0.25;
		const goalX = spore.homeX + Math.sin(time * 0.31 + spore.seed * 20) * wander;
		const goalY = spore.homeY + Math.cos(time * 0.24 + spore.seed * 33) * wander * 1.3;
		const weight = 1 + spore.radius / 70;  // Large ones are lazy
		let pushX = (goalX - spore.x) * PULL_HOME, pushY = (goalY - spore.y) * PULL_HOME;
		if (pointer.isThere) {
			const awayX = spore.x - pointer.x, awayY = spore.y - pointer.y;
			const distance = Math.hypot(awayX, awayY) || 1;
			const near = 1 - distance / (spore.radius + REACH);
			if (near > 0) {
				pushX += (awayX / distance) * SHOVE * near + pointer.speedX * CARRY * near;
				pushY += (awayY / distance) * SHOVE * near + pointer.speedY * CARRY * near;
			}
		}
		const slow = Math.exp(-WATER * seconds);
		spore.speedX = (spore.speedX + (pushX / weight) * seconds) * slow;
		spore.speedY = (spore.speedY + (pushY / weight) * seconds) * slow;
		const speed = Math.hypot(spore.speedX, spore.speedY);
		if (speed > FASTEST) {
			spore.speedX *= FASTEST / speed;
			spore.speedY *= FASTEST / speed;
		}
		spore.x += spore.speedX * seconds;
		spore.y += spore.speedY * seconds;
	}
}
