import type { Metadata } from 'next';
import { title, description } from '../app/cv/designs';

const PREVIEW_IMAGE_URL =
	'https://res.cloudinary.com/db9eklbab/image/upload/v1762706447/Mine-ghibili_agnsvw.png';
const BASE_URL = 'https://ayushrajput.in';

export const siteConfig: Metadata = {
	title,
	description,
	icons: {
		icon: '/favicon.ico',
	},
	applicationName: 'Ayush Rajput - Portfolio',
	creator: 'Ayush Rajput',
	authors: [{ name: 'Ayush Rajput', url: BASE_URL }],
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-video-preview': -1,
			'max-image-preview': 'large',
			'max-snippet': -1,
		},
	},
	verification: {
		google: 'your-google-verification-code', // Add your Google Search Console verification code
	},

	openGraph: {
		title,
		description,
		siteName: 'Ayush Rajput - Portfolio',
		url: BASE_URL,
		locale: 'en_US',
		type: 'website',
		images: [
			{
				url: PREVIEW_IMAGE_URL,
				width: 1200,
				height: 630,
				alt: title,
			},
		],
	},
	category: 'Web Development Portfolio',
	alternates: {
		canonical: BASE_URL,
	},
	metadataBase: new URL(BASE_URL),
};
