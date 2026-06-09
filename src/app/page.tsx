import Slide from './components/Slider';
import ClientChrome from './components/ClientChrome';
import FloatingBottomNav from './components/FloatingBottomNav';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import ProjectsSection from './components/sections/ProjectSection';
import ExperienceSection from './components/sections/ExperienceSection';
import SkillsSection from './components/sections/SkillSectionV2';
import GithubStatsSection from './components/sections/GithubStatsSection';
import ContactSection from './components/sections/LinksSection';
import Footer from './components/sections/Footer';

export default function Home() {
	return (
		<div className='relative w-full overflow-x-hidden bg-background text-foreground'>
			{/* Fixed backdrop: subtle grid + drifting accent aurora */}
			<div
				aria-hidden='true'
				className='pointer-events-none fixed inset-0 z-0 overflow-hidden'
			>
				<div className='absolute inset-0 bg-grid' />
				<div className='bg-aurora' />
			</div>

			<ClientChrome />

			<main className='relative z-10 flex flex-col'>
				<HeroSection />
				<Slide>
					<AboutSection />
				</Slide>
				<Slide>
					<ProjectsSection />
				</Slide>
				<Slide>
					<ExperienceSection />
				</Slide>
				<Slide>
					<SkillsSection />
				</Slide>
				<Slide>
					<GithubStatsSection />
				</Slide>
				<Slide>
					<ContactSection />
				</Slide>
			</main>

			<Slide>
				<Footer />
			</Slide>

			<FloatingBottomNav />
		</div>
	);
}
