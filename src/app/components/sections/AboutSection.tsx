'use client';
import { useState, useEffect } from 'react';
import { Briefcase, Calendar, MapPin, ArrowRight, Clock } from 'lucide-react';
import { useTrackSection } from '@/app/hooks/useTrackSection';
import { SectionId } from '@/app/services/appwrite';
import { experienceName, type Experience } from '@/app/data/experiences';
import ExperienceModal from '../ExperienceModal';

const stats = [
	{ icon: Clock, value: '1.5+ Years', label: 'Experience' },
	{ icon: Briefcase, value: '8+ Projects', label: 'Completed' },
];

export default function AboutSection() {
	const sectionRef = useTrackSection({ sectionId: SectionId.ABOUT });
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [experiences, setExperiences] = useState<Experience[]>([]);

	useEffect(() => {
		fetch('/api/experiences')
			.then((res) => res.json())
			.then((data) => setExperiences(data.experiences || []))
			.catch((error) => console.error('Error fetching experiences:', error));
	}, []);

	// Current role drives the highlighted card; fall back to the most recent.
	const currentRole =
		experiences.find((e) => e.current) ?? experiences[0] ?? null;

	// Shape expected by the modal.
	const modalExperiences = experiences.map((e) => ({
		name: experienceName(e),
		timeline: e.timeline,
		type: e.type,
		location: e.location,
		description: e.description,
		subDescriptions: e.subDescriptions,
	}));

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

					<div className='mx-auto max-w-3xl'>
						{/* Content */}
						<div className='space-y-6'>
							<p className='text-base leading-relaxed text-muted-foreground sm:text-lg'>
								I&apos;m a Full Stack Developer based in India who turns ideas
								into production-ready products. I care about clean architecture,
								fast load times, and interfaces that feel effortless — and
								I&apos;ve shipped everything from EV-charging mobile apps to
								enterprise dashboards and eCommerce platforms.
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
							{currentRole && (
								<div className='rounded-2xl border border-brand/20 bg-gradient-to-br from-brand/5 to-transparent p-5'>
									<div className='mb-3 flex items-start gap-3'>
										<div className='grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-brand to-brand-secondary text-brand-foreground'>
											<Briefcase className='h-5 w-5' />
										</div>
										<div className='flex-1'>
											<h3 className='font-display text-lg font-bold'>
												{currentRole.role}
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
							)}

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
				experiences={modalExperiences}
			/>
		</>
	);
}
