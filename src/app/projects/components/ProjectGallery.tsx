'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function ProjectGallery({
	images,
	title,
}: {
	images: string[];
	title: string;
}) {
	const [active, setActive] = useState(0);

	if (!images || images.length === 0) return null;

	const go = (dir: number) =>
		setActive((prev) => (prev + dir + images.length) % images.length);

	return (
		<div className='space-y-4'>
			{/* Main image */}
			<div className='group relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-secondary'>
				<Image
					src={images[active]}
					alt={`${title} screenshot ${active + 1}`}
					fill
					priority
					sizes='(max-width: 1024px) 100vw, 70vw'
					className='object-cover object-top'
				/>

				{images.length > 1 && (
					<>
						<button
							onClick={() => go(-1)}
							aria-label='Previous image'
							className='absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-background/70 text-foreground backdrop-blur transition-all hover:bg-background opacity-0 group-hover:opacity-100'
						>
							<ChevronLeft className='h-5 w-5' />
						</button>
						<button
							onClick={() => go(1)}
							aria-label='Next image'
							className='absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-background/70 text-foreground backdrop-blur transition-all hover:bg-background opacity-0 group-hover:opacity-100'
						>
							<ChevronRight className='h-5 w-5' />
						</button>
						<span className='absolute bottom-3 right-3 rounded-full bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur'>
							{active + 1} / {images.length}
						</span>
					</>
				)}
			</div>

			{/* Thumbnails */}
			{images.length > 1 && (
				<div className='flex flex-wrap gap-3'>
					{images.map((img, i) => (
						<button
							key={img}
							onClick={() => setActive(i)}
							aria-label={`View image ${i + 1}`}
							className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
								i === active
									? 'border-brand'
									: 'border-transparent opacity-60 hover:opacity-100'
							}`}
						>
							<Image
								src={img}
								alt={`${title} thumbnail ${i + 1}`}
								fill
								sizes='96px'
								className='object-cover object-top'
							/>
						</button>
					))}
				</div>
			)}
		</div>
	);
}
