'use client';
import { useState } from 'react';
import { useTrackSection } from '@/app/hooks/useTrackSection';
import { SectionId } from '@/app/services/appwrite';
import { motion } from 'framer-motion';
import {
	MapPin,
	Calendar,
	ChevronDown,
	Rocket,
	Laptop,
	DollarSign,
	ShoppingCart,
} from 'lucide-react';

interface IExperience {
	name: string;
	timeline: string;
	type: string;
	location: string;
	description: string;
	subDescriptions: string[];
	icon: React.ReactNode;
}

const experiences: IExperience[] = [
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
		icon: <Rocket className='h-4 w-4 text-white' />,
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
		icon: <Laptop className='h-4 w-4 text-white' />,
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
		icon: <DollarSign className='h-4 w-4 text-white' />,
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
		icon: <ShoppingCart className='h-4 w-4 text-white' />,
	},
];

export default function ExperienceSection() {
	const sectionRef = useTrackSection({ sectionId: SectionId.EXPERIENCE });
	const [expandedItems, setExpandedItems] = useState<number[]>([0]);
	const [showAll, setShowAll] = useState(false);

	const toggleExpanded = (index: number) =>
		setExpandedItems((prev) =>
			prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
		);

	const visibleExperiences = showAll ? experiences : experiences.slice(0, 2);

	return (
		<section id='experience' ref={sectionRef} className='py-20 sm:py-28'>
			<div className='mx-auto max-w-5xl px-4 sm:px-6 lg:px-8'>
				<div className='mb-14 text-center'>
					<p className='mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-brand'>
						Experience
					</p>
					<h2 className='font-display text-3xl font-bold sm:text-4xl'>
						My professional <span className='text-gradient-accent'>journey</span>
					</h2>
					<p className='mx-auto mt-3 max-w-2xl text-muted-foreground'>
						{showAll
							? `My complete journey across ${experiences.length} roles.`
							: `Recent highlights (${visibleExperiences.length} of ${experiences.length}).`}
					</p>
				</div>

				<div className='relative'>
					{/* Timeline rail */}
					<div className='absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-brand/60 via-border to-transparent md:left-6' />

					{visibleExperiences.map((exp, index) => {
						const isOpenItem = expandedItems.includes(index);
						return (
							<motion.div
								key={index}
								initial={{ opacity: 0, x: -24 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true, amount: 0.2 }}
								transition={{ duration: 0.5, delay: index * 0.08 }}
								className='relative mb-6 pl-16 md:pl-20'
							>
								{/* Node */}
								<div className='absolute left-5 top-6 z-10 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-secondary shadow-lg shadow-brand/30 md:left-6'>
									{exp.icon}
								</div>

								<div className='overflow-hidden rounded-2xl border border-border bg-card/70 backdrop-blur-sm transition-all duration-300 hover:border-brand/40'>
									<button
										onClick={() => toggleExpanded(index)}
										className='w-full p-5 text-left focus:outline-none sm:p-6'
									>
										<div className='flex items-start justify-between gap-4'>
											<div className='flex-1'>
												<h3 className='mb-3 font-display text-lg font-bold sm:text-xl'>
													{exp.name}
												</h3>
												<div className='flex flex-wrap gap-2'>
													<span className='rounded-full bg-gradient-to-r from-brand to-brand-secondary px-3 py-1 text-xs font-semibold text-brand-foreground'>
														{exp.type}
													</span>
													<span className='inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground'>
														<MapPin className='h-3 w-3' />
														{exp.location}
													</span>
													<span className='inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground'>
														<Calendar className='h-3 w-3' />
														{exp.timeline}
													</span>
												</div>
											</div>
											<div className='grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-secondary'>
												<ChevronDown
													className={`h-5 w-5 text-brand transition-transform duration-300 ${
														isOpenItem ? 'rotate-180' : ''
													}`}
												/>
											</div>
										</div>
									</button>

									<motion.div
										initial={false}
										animate={{
											height: isOpenItem ? 'auto' : 0,
											opacity: isOpenItem ? 1 : 0,
										}}
										transition={{ duration: 0.3 }}
										className='overflow-hidden'
									>
										<div className='border-t border-border px-5 pb-6 pt-4 sm:px-6'>
											<p className='mb-4 leading-relaxed text-muted-foreground'>
												{exp.description}
											</p>
											<ul className='space-y-3'>
												{exp.subDescriptions.map((subDesc, subIndex) => (
													<li key={subIndex} className='flex gap-3'>
														<span className='mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand' />
														<p className='flex-1 text-sm leading-relaxed text-muted-foreground'>
															<span className='font-semibold text-foreground'>
																{subDesc.split(':')[0]}
																{subDesc.includes(':') ? ':' : ''}
															</span>
															<span className='ml-1'>
																{subDesc.split(':').slice(1).join(':')}
															</span>
														</p>
													</li>
												))}
											</ul>
										</div>
									</motion.div>
								</div>
							</motion.div>
						);
					})}
				</div>

				<div className='mt-10 text-center'>
					{!showAll && experiences.length > 2 ? (
						<button
							onClick={() => setShowAll(true)}
							className='group inline-flex items-center gap-2 rounded-full border border-border px-7 py-3 font-semibold transition-all duration-300 hover:border-brand/60 hover:text-brand'
						>
							Show all experience ({experiences.length})
							<ChevronDown className='h-4 w-4 transition-transform group-hover:translate-y-0.5' />
						</button>
					) : showAll ? (
						<button
							onClick={() => setShowAll(false)}
							className='inline-flex items-center gap-2 rounded-full border border-border px-7 py-3 font-semibold transition-all duration-300 hover:border-brand/60 hover:text-brand'
						>
							Show less
						</button>
					) : null}
				</div>
			</div>
		</section>
	);
}
