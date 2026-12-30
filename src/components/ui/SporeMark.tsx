/** Ripe: it is there. Growing: it is being tested. Empty: there is only a place for it. */
export type SporeState = 'ripe' | 'growing' | 'empty';

interface SporeMarkProps {
	state?: SporeState;
	size?: number;
	/** Turns it a little, so that no two neighbors look the same. */
	turn?: number;
}

// The outline, the core and the shine of a cell on the launcher's first page
const SHELL = 'M411 150C411 154 410 159 407 162C404 165 399 166 395 166C391 166 385 165 382 163C380 160 379 154 379 150C379 146 380 141 383 138C386 135 391 132 395 132C399 132 404 135 407 138C410 141 411 146 411 150Z';
const CORE = 'M401 152C400 154 398 155 396 157C395 158 392 159 391 159C389 159 387 157 386 155C385 153 384 150 385 148C386 147 389 145 391 145C393 144 396 144 397 145C399 147 401 150 401 152Z';
const SHINE = 'M405 144C405 145 404 146 403 147C403 147 401 147 400 146C400 146 399 145 399 144C399 143 400 142 400 141C401 141 402 141 403 142C404 142 405 143 405 144Z';

export default function SporeMark({ state = 'ripe', size = 16, turn = 0 }: SporeMarkProps) {
	return (
		<svg viewBox="375 129 40 41" width={size} height={size} aria-hidden className={`shrink-0 overflow-visible ${state === 'ripe' ? 'drop-shadow-[0_0_5px_#9ae62e80]' : ''}`} style={{ rotate: `${turn}deg` }}>
			{state === 'ripe' && <><path d={SHELL} fill="#8bcf28" stroke="#c6f27a" strokeWidth="2" /><path d={CORE} fill="#1d4413" /><path d={SHINE} fill="#e6ffb0" /></>}
			{state === 'growing' && <><path d={SHELL} fill="#a6ec2a22" stroke="#a6ec2a" strokeWidth="3" /><path d={CORE} fill="#a6ec2a" /></>}
			{state === 'empty' && <path d={SHELL} fill="none" stroke="#6d8796" strokeWidth="3" strokeDasharray="7 5" />}
		</svg>
	);
}
