'use client';
import { useState } from 'react';
import { X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Experience {
	name: string;
	timeline: string;
	type: string;
	location: string;
	description: string;
	subDescriptions: string[];
}

interface ExperienceModalProps {
	isOpen: boolean;
	onClose: () => void;
	experiences: Experience[];
}

export default function ExperienceModal({
	isOpen,
	onClose,
	experiences,
}: ExperienceModalProps) {
	const [expandedItems, setExpandedItems] = useState<number[]>([0]);

	const toggleExpanded = (index: number) => {
		setExpandedItems((prev) =>
			prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
		);
	};

	return (
		<AnimatePresence>
			{isOpen && (
				<>
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						onClick={onClose}
						className='fixed inset-0 z-50 bg-black/70 backdrop-blur-sm'
					/>

					<motion.div
						initial={{ opacity: 0, scale: 0.96, y: 20 }}
						animate={{ opacity: 1, scale: 1, y: 0 }}
						exit={{ opacity: 0, scale: 0.96, y: 20 }}
						className='fixed inset-4 z-50 flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl md:inset-8 lg:inset-16'
					>
						{/* Header */}
						<div className='flex items-center justify-between border-b border-border p-6'>
							<h2 className='font-display text-2xl font-bold md:text-3xl'>
								My <span className='text-gradient-accent'>experience</span>
							</h2>
							<button
								onClick={onClose}
								aria-label='Close'
								className='rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground'
							>
								<X className='h-6 w-6' />
							</button>
						</div>

						{/* Scrollable timeline */}
						<div className='flex-1 overflow-y-auto p-6'>
							<div className='mx-auto max-w-4xl'>
								<div className='relative'>
									<div className='absolute left-6 top-0 h-full w-px -translate-x-1/2 bg-border' />

									{experiences.map((exp, index) => {
										const isOpenItem = expandedItems.includes(index);
										return (
											<div key={index} className='group relative mb-4'>
												<div className='absolute left-6 top-7 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-gradient-to-br from-brand to-brand-secondary ring-4 ring-card' />

												<button
													onClick={() => toggleExpanded(index)}
													className='ml-12 w-full rounded-xl border border-border bg-background/50 p-5 text-left transition-all duration-300 hover:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/40'
												>
													<div className='mb-3 flex items-start justify-between gap-4'>
														<div className='flex-1'>
															<h3 className='mb-2 font-display text-lg font-bold'>
																{exp.name}
															</h3>
															<div className='flex flex-wrap gap-2'>
																<span className='rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground'>
																	{exp.type}
																</span>
																<span className='rounded-full border border-brand/20 bg-brand/10 px-3 py-1 text-xs font-medium text-brand'>
																	{exp.location}
																</span>
															</div>
														</div>
														<div className='flex flex-col items-end gap-2'>
															<span className='whitespace-nowrap text-xs font-medium text-muted-foreground'>
																{exp.timeline}
															</span>
															<ChevronDown
																className={`h-5 w-5 text-brand transition-transform duration-300 ${
																	isOpenItem ? 'rotate-180' : ''
																}`}
															/>
														</div>
													</div>

													<div
														className={`overflow-hidden transition-all duration-500 ease-in-out ${
															isOpenItem
																? 'max-h-[32rem] opacity-100'
																: 'max-h-0 opacity-0'
														}`}
													>
														<div className='border-t border-border pt-4'>
															<p className='mb-4 text-sm text-muted-foreground'>
																{exp.description}
															</p>
															<ul className='space-y-2 text-sm text-muted-foreground'>
																{exp.subDescriptions.map((subDesc, subIndex) => (
																	<li key={subIndex} className='flex gap-2'>
																		<span className='mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand' />
																		<span>
																			<span className='font-medium text-foreground'>
																				{subDesc.split(':')[0]}
																				{subDesc.includes(':') ? ':' : ''}
																			</span>
																			<span className='ml-1'>
																				{subDesc.split(':').slice(1).join(':')}
																			</span>
																		</span>
																	</li>
																))}
															</ul>
														</div>
													</div>
												</button>
											</div>
										);
									})}
								</div>
							</div>
						</div>
					</motion.div>
				</>
			)}
		</AnimatePresence>
	);
}
