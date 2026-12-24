export const designs = {
	portrait: 'Portrait',
	brief: 'The brief',
	console: 'Build console',
	interview: 'Quick interview',
	letter: 'Founder letter',
};

export type Design = keyof typeof designs;

export function isDesign(value: string): value is Design {
	return Object.prototype.hasOwnProperty.call(designs, value);
}

export const title = 'Ayush Rajput | Full-stack product engineer';
export const description =
	'Ayush Rajput, full-stack product engineer in New Delhi. Explore AI agents, healthcare software and mobile apps built with Python, TypeScript and React Native.';

export const palettes = {
	iris: 'Iris',
	pine: 'Pine',
	vermilion: 'Vermilion',
	honey: 'Honey',
	cornflower: 'Cornflower',
};

export type Palette = keyof typeof palettes;

export function getPalette(value?: string | null): Palette | undefined {
	return value && Object.hasOwn(palettes, value) ? (value as Palette) : undefined;
}

export function paletteProps(palette?: Palette) {
	return {
		'data-palette': palette,
		'data-tone': palette === 'honey' || palette === 'cornflower' ? 'dark' : 'light',
	};
}

// Layout editions are independent of the original color-only comparison.
export const editions = {
	draft: { name: 'Notebook', palette: 'honey', work: 'What I delivered' },
	field: { name: 'Field notes', palette: 'pine', work: 'Selected work' },
	lab: { name: 'Prototype', palette: 'cornflower', work: 'What I delivered' },
	chat: { name: 'Conversation', palette: 'iris', work: 'What did I build?' },
	deck: { name: 'The deck', palette: 'vermilion', work: 'My track record' },
} as const;

export type Edition = keyof typeof editions;
export const defaultEdition: Edition = 'draft';
export function getEdition(value?: string | null): Edition | undefined {
	return value && Object.hasOwn(editions, value) ? (value as Edition) : undefined;
}
