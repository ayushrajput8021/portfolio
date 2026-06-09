'use client';
import Image from 'next/image';
import { useState } from 'react';
import { Briefcase, Calendar, MapPin, ArrowRight, Clock } from 'lucide-react';
import { useTrackSection } from '@/app/hooks/useTrackSection';
import { SectionId } from '@/app/services/appwrite';
import ExperienceModal from '../ExperienceModal';

const currentRole = {
	title: 'Full Stack Developer',
	company: 'IntelliSQR',
	timeline: 'June 2024 - Present',
	location: 'New Delhi, India',
};

const experiences = [
	{
		name: 'Full Stack Developer - IntelliSQR',
		timeline: 'June 2025 - Ongoing',
		type: 'On-site',
		location: 'New Delhi, India',
		description:
			'Developed and deployed a peer-to-peer EV charging mobile app using React Native, successfully published on both the Google Play Store and Apple App Store, enabling users to share and access charging stations seamlessly',
		subDescriptions: [
			'Designed the database schema and developed the backend system using Node.js and PostgreSQL for an enterprise mobile app, enabling streamlined lead management, sales tracking, and secure access to training materials for ground workforce',
			'Led cloud migration from Azure to AWS, setting up and optimizing services including EC2, Lambda, S3, and CloudFront (CDN) to enhance scalability, reliability, and cost efficiency',
		],
	},
	{
		name: 'Full Stack Developer - Freelance',
		timeline: 'Jan 2025 - Aug 2025',
		type: 'Freelance',
		location: 'Remote',
		description:
			'Enhanced a full-stack application by optimizing database and code performance for scalability while initiating landing page development.',
		subDescriptions: [
			'Database Migration: Migrated PostgreSQL to use the Drizzle ORM, improving database efficiency and maintainability.',
			'Front-End Optimization: Improved React code to efficiently handle large datasets, enhancing performance and user experience.',
			'Back-End Refactoring: Refactored Node.js code to manage increased data volume, ensuring scalability and reliability.',
			"Landing Page Development: Currently designing and building the product's landing page to support marketing and user engagement.",
		],
	},
	{
		name: 'Full Stack Developer - Upwork Freelance',
		timeline: 'Oct 2024 - Jan 2025',
		type: 'Freelance',
		location: 'Remote',
		description:
			'Developed and deployed a full-stack financial dashboard and user management system with comprehensive documentation.',
		subDescriptions: [
			'Front-End Development: Converted Figma designs into functional React code, creating an interactive financial dashboard and user management interface.',
			'Back-End Development: Built a Node.js backend integrated with PostgreSQL to support data management and application functionality.',
			"Deployment: Successfully deployed the entire application on the client's virtual machine, ensuring operational readiness.",
			'Documentation: Created detailed documentation, including configuration, manual, dependencies, and database guides, to support client use and maintenance.',
		],
	},
	{
		name: 'Associate Full Stack Developer - IntelliSQR',
		timeline: 'June 2024 - June 2025',
		type: 'On-site',
		location: 'Delhi, India',
		description:
			'Developed and deployed a full-stack eCommerce platform with integrated payment processing, automated communication systems, and robust cloud infrastructure.',
		subDescriptions: [
			'Deployed applications on Azure VM using Docker, established CI/CD pipelines, and configured Nginx as a reverse proxy for different services, ensuring efficient and reliable deployment.',
			'Integrated WhatsApp API into the application to facilitate automated user responses and enhance communication efficiency.',
			'Implemented Razorpay for seamless monthly subscription management and payment processing, optimizing the user experience.',
			'Developed a robust Node.js backend with PostgreSQL for an eCommerce platform, ensuring high performance and reliable data handling.',
		],
	},
];

const stats = [
	{ icon: Clock, value: '1.5+ Years', label: 'Experience' },
	{ icon: Briefcase, value: '8+ Projects', label: 'Completed' },
];

export default function AboutSection() {
	const sectionRef = useTrackSection({ sectionId: SectionId.ABOUT });
	const [isModalOpen, setIsModalOpen] = useState(false);

	return (
		<>
			<section id='about' ref={sectionRef} className='py-20 sm:py-28'>
				<div className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
					<div className='mb-12 text-center'>
						<p className='mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-brand'>
							About
						</p>
						<h2 className='font-display text-3xl font-bold sm:text-4xl'>
							Building digital experiences,{' '}
							<span className='text-gradient-accent'>not just code</span>
						</h2>
					</div>

					<div className='grid items-start gap-10 md:grid-cols-[300px_1fr] md:gap-14'>
						{/* Photo */}
						<div className='group relative mx-auto w-full max-w-[300px] md:mx-0'>
							<div className='absolute -inset-3 rounded-3xl bg-gradient-to-br from-brand/30 to-brand-secondary/10 opacity-60 blur-xl transition-opacity duration-500 group-hover:opacity-100' />
							<Image
								src='https://res.cloudinary.com/db9eklbab/image/upload/v1762706447/Mine-ghibili_agnsvw.png'
								alt='Ayush Rajput'
								className='relative h-auto w-full rounded-2xl border border-border object-cover shadow-xl grayscale transition-all duration-500 group-hover:grayscale-0'
								width={450}
								height={450}
							/>
						</div>

						{/* Content */}
						<div className='space-y-6'>
							<p className='text-base leading-relaxed text-muted-foreground sm:text-lg'>
								I&apos;m a Full Stack Developer based in India who turns ideas
								into production-ready products. I care about clean
								architecture, fast load times, and interfaces that feel
								effortless — and I&apos;ve shipped everything from EV-charging
								mobile apps to enterprise dashboards and eCommerce platforms.
							</p>

							{/* Stats */}
							<div className='flex flex-wrap gap-4'>
								{stats.map(({ icon: Icon, value, label }) => (
									<div
										key={label}
										className='flex items-center gap-3 rounded-xl border border-border bg-card/60 px-4 py-3'
									>
										<div className='grid h-10 w-10 place-items-center rounded-lg bg-brand/10 text-brand'>
											<Icon className='h-5 w-5' />
										</div>
										<div>
											<p className='font-semibold'>{value}</p>
											<p className='text-sm text-muted-foreground'>{label}</p>
										</div>
									</div>
								))}
							</div>

							{/* Current role */}
							<div className='rounded-2xl border border-brand/20 bg-gradient-to-br from-brand/5 to-transparent p-5'>
								<div className='mb-3 flex items-start gap-3'>
									<div className='grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-brand to-brand-secondary text-brand-foreground'>
										<Briefcase className='h-5 w-5' />
									</div>
									<div className='flex-1'>
										<h3 className='font-display text-lg font-bold'>
											{currentRole.title}
										</h3>
										<p className='font-medium text-brand'>
											{currentRole.company}
										</p>
									</div>
									<span className='rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-brand'>
										Current
									</span>
								</div>
								<div className='flex flex-wrap gap-4 text-sm text-muted-foreground'>
									<span className='flex items-center gap-1.5'>
										<Calendar className='h-4 w-4' /> {currentRole.timeline}
									</span>
									<span className='flex items-center gap-1.5'>
										<MapPin className='h-4 w-4' /> {currentRole.location}
									</span>
								</div>
							</div>

							<button
								onClick={() => setIsModalOpen(true)}
								className='group inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-semibold transition-all duration-300 hover:border-brand/60 hover:text-brand'
							>
								View full experience
								<ArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-1' />
							</button>
						</div>
					</div>
				</div>
			</section>

			<ExperienceModal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				experiences={experiences}
			/>
		</>
	);
}
