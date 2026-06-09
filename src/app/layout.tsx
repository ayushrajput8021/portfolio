import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Sora } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/config/site-config';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/react';
import { GoogleAnalytics } from '@next/third-parties/google';
import { ThemeProvider } from 'next-themes';
import AnalyticsProvider from './components/AnalyticsProvider';

const nunito = localFont({
	src: './fonts/Nunito-Regular.ttf',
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
		jobTitle: 'Full Stack Developer',
		description:
			'Full Stack Developer specializing in React, Node.js, TypeScript & Next.js',
		sameAs: [
			'https://github.com/ayushrajput',
			'https://linkedin.com/in/ayushrajput',
		],
		knowsAbout: [
			'JavaScript',
			'TypeScript',
			'React',
			'Node.js',
			'Next.js',
			'MongoDB',
			'PostgreSQL',
			'Web Development',
		],
	};

	return (
		<html lang='en' suppressHydrationWarning>
			<head>
				<script
					defer
					src='https://cloud.umami.is/script.js'
					data-website-id='895fa928-e1bd-4626-9bad-2af0d108c567'
				></script>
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
