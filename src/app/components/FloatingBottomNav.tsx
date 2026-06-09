'use client';
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
	Home,
	User,
	FolderOpen,
	Briefcase,
	Code,
	Mail,
} from 'lucide-react';
import { SectionId } from '@/app/services/appwrite';

interface NavItem {
	id: SectionId;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	icon: React.ComponentType<any>;
	label: string;
}

const navItems: NavItem[] = [
	{ id: SectionId.HERO, icon: Home, label: 'Home' },
	{ id: SectionId.ABOUT, icon: User, label: 'About' },
	{ id: SectionId.PROJECTS, icon: FolderOpen, label: 'Projects' },
	{ id: SectionId.EXPERIENCE, icon: Briefcase, label: 'Experience' },
	{ id: SectionId.SKILLS, icon: Code, label: 'Skills' },
	{ id: SectionId.CONTACT, icon: Mail, label: 'Contact' },
];

export default function FloatingBottomNav() {
	const [activeSection, setActiveSection] = useState<SectionId>(SectionId.HERO);
	const [hovered, setHovered] = useState<SectionId | null>(null);
	const [isFooterVisible, setIsFooterVisible] = useState(false);
	const observerRef = useRef<IntersectionObserver | null>(null);

	useEffect(() => {
		// Track which section is most in view, keyed by element id.
		const ratios = new Map<SectionId, number>();
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					const id = entry.target.id as SectionId;
					ratios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
				});
				let best: SectionId = SectionId.HERO;
				let max = 0;
				ratios.forEach((ratio, id) => {
					if (ratio > max) {
						max = ratio;
						best = id;
					}
				});
				if (max > 0) setActiveSection(best);
			},
			{ rootMargin: '-20% 0px -20% 0px', threshold: [0.1, 0.25, 0.5, 0.75] }
		);
		observerRef.current = observer;

		navItems.forEach(({ id }) => {
			const el = document.getElementById(id);
			if (el) observer.observe(el);
		});

		const footer = document.querySelector('footer');
		const footerObserver = new IntersectionObserver(
			([entry]) => setIsFooterVisible(entry.isIntersecting),
			{ threshold: 0.1 }
		);
		if (footer) footerObserver.observe(footer);

		const onScroll = () => {
			if (window.scrollY < 120) setActiveSection(SectionId.HERO);
		};
		window.addEventListener('scroll', onScroll, { passive: true });

		return () => {
			observer.disconnect();
			footerObserver.disconnect();
			window.removeEventListener('scroll', onScroll);
		};
	}, []);

	const scrollToSection = (id: SectionId) => {
		if (id === SectionId.HERO) {
			window.scrollTo({ top: 0, behavior: 'smooth' });
			return;
		}
		document
			.getElementById(id)
			?.scrollIntoView({ behavior: 'smooth', block: 'start' });
	};

	return (
		<AnimatePresence>
			{activeSection !== SectionId.HERO && !isFooterVisible && (
				<motion.nav
					initial={{ y: 100, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					exit={{ y: 100, opacity: 0 }}
					transition={{ duration: 0.3 }}
					className='fixed bottom-6 left-1/2 z-40'
					style={{ x: '-50%' }}
					aria-label='Section navigation'
				>
					<div className='flex items-center gap-1 rounded-full border border-border bg-card/80 px-2 py-1.5 shadow-xl backdrop-blur-xl'>
						{navItems.map((item) => {
							const Icon = item.icon;
							const isActive = activeSection === item.id;
							return (
								<div
									key={item.id}
									className='relative flex items-center justify-center'
									onMouseEnter={() => setHovered(item.id)}
									onMouseLeave={() => setHovered(null)}
								>
									<motion.button
										onClick={() => scrollToSection(item.id)}
										aria-label={item.label}
										className={`relative rounded-full p-2 transition-colors duration-300 ${
											isActive
												? 'text-brand-foreground'
												: 'text-muted-foreground hover:text-foreground'
										}`}
										whileTap={{ scale: 0.9 }}
									>
										{isActive && (
											<motion.span
												layoutId='nav-active'
												className='absolute inset-0 rounded-full bg-gradient-to-r from-brand to-brand-secondary'
												transition={{ type: 'spring', stiffness: 400, damping: 30 }}
											/>
										)}
										<Icon size={16} className='relative h-4 w-4' />
									</motion.button>

									<AnimatePresence>
										{hovered === item.id && (
											<motion.span
												initial={{ opacity: 0, y: 5 }}
												animate={{ opacity: 1, y: 0 }}
												exit={{ opacity: 0, y: 5 }}
												transition={{ duration: 0.15 }}
												className='pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-popover px-2.5 py-1 text-xs font-medium text-popover-foreground shadow-lg'
											>
												{item.label}
											</motion.span>
										)}
									</AnimatePresence>
								</div>
							);
						})}
					</div>
				</motion.nav>
			)}
		</AnimatePresence>
	);
}
