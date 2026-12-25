import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
	designs,
	isDesign,
	description,
	title,
	getEdition,
	editions,
	getPalette,
	paletteProps,
} from '../designs';
import Resume from '../Resume';
import { siteConfig } from '@/config/site-config';

type Props = { params: { design: string }; searchParams: { edition?: string; palette?: string } };

export function generateStaticParams() {
	return Object.keys(designs).map((design) => ({ design }));
}

export function generateMetadata({ params }: Props): Metadata {
	const url = '/cv/' + params.design;
	return {
		title,
		description,
		alternates: { canonical: url },
		robots: { index: false, follow: true },
		openGraph: {
			title,
			description,
			url,
			type: 'profile',
			images: siteConfig.openGraph?.images,
		},
	};
}

export default function Page({ params, searchParams }: Props) {
	if (!isDesign(params.design)) notFound();
	if (params.design !== 'brief') return <Resume design={params.design} />;
	const edition = getEdition(searchParams.edition);
	return (
		<div {...paletteProps(edition ? editions[edition].palette : getPalette(searchParams.palette))}>
			<Resume design='brief' edition={edition} />
		</div>
	);
}
