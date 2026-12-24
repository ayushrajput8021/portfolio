import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Sora } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/config/site-config';
import { GITHUB_URL, LINKEDIN_URL } from './utils/constants';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/react';
import { GoogleAnalytics } from '@next/third-parties/google';
import { ThemeProvider } from 'next-themes';
import AnalyticsProvider from './components/AnalyticsProvider';

const nunito = localFont({
	src: './fonts/Nunito-Regular.woff2',
	weight: 'normal',
	style: 'normal',
	variable: '--font-nunito',
	display: 'swap',
});

// Bold geometric display face for headlines.
const sora = Sora({
	subsets: ['latin'],
	weight: ['500', '600', '700', '800'],
	variable: '--font-display',
	display: 'swap',
});

export const metadata: Metadata = siteConfig;

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: 'Ayush Rajput',
		url: 'https://ayushrajput.in',
		jobTitle: 'Full-Stack Product Engineer',
		description: siteConfig.description,
		sameAs: [GITHUB_URL, LINKEDIN_URL],
		knowsAbout: [
			'TypeScript', 'JavaScript', 'React', 'Next.js', 'React Native', 'Expo',
			'Node.js', 'NestJS', 'PostgreSQL', 'Redis', 'MongoDB', 'Firebase',
			'Python', 'FastAPI', 'AI agents', 'Retrieval-augmented generation', 'pgvector',
			'Azure Functions', 'AWS', 'Docker',
		],
	};

	return (
		<html lang='en' suppressHydrationWarning>
			<head>
				<script
					type='application/ld+json'
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
				/>
			</head>
			<body
				className={`${nunito.variable} ${sora.variable} font-sans antialiased`}
			>
				<ThemeProvider
					attribute='class'
					defaultTheme='dark'
					enableSystem={false}
					enableColorScheme
				>
					<AnalyticsProvider>{children}</AnalyticsProvider>
				</ThemeProvider>
				<Analytics />
				<SpeedInsights />
				<GoogleAnalytics gaId='G-TBV6GNBDJ8' />
			</body>
		</html>
	);
}
