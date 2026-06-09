'use client';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import { useTrackSection } from '@/app/hooks/useTrackSection';
import { SectionId } from '@/app/services/appwrite';
import { Layout, Server, Database, Cloud } from 'lucide-react';

// Devops
import AwsIcon from '@/app/images/Devops/AWS.svg';
import NginxIcon from '@/app/images/Devops/NGINX.svg';
import VercelIcon from '@/app/images/Devops/Vercel.svg';
import DockerIcon from '@/app/images/Devops/Docker.svg';
import AzureIcon from '@/app/images/Devops/azure.svg';
// Frontend
import ReactIcon from '@/app/images/Frontend/React.svg';
import NextIcon from '@/app/images/Frontend/nextjs.svg';
import TailwindIcon from '@/app/images/Frontend/TailwindCSS.svg';
import ReduxIcon from '@/app/images/Frontend/Redux.svg';
import TypescriptIcon from '@/app/images/Frontend/TypeScript.svg';
import JavascriptIcon from '@/app/images/Frontend/JavaScript.svg';
// Backend
import NodeIcon from '@/app/images/Backend/Node.js.svg';
import ExpressIcon from '@/app/images/Backend/express-js.svg';
import FlaskIcon from '@/app/images/Backend/Flask.svg';
import PythonIcon from '@/app/images/Backend/python.svg';
import FastApiIcon from '@/app/images/Backend/FastAPI.svg';
// Database
import MongodbIcon from '@/app/images/Database/MongoDB.svg';
import PostgresqlIcon from '@/app/images/Database/PostgresSQL.svg';
import MysqlIcon from '@/app/images/Database/MySQL.svg';
import RedisIcon from '@/app/images/Database/Redis.svg';

// Icons with dark fills that need inverting in dark mode.
const darkModeIcons = new Set([NextIcon, ExpressIcon, VercelIcon, FlaskIcon]);
const isDarkIcon = (iconSrc: string): boolean => darkModeIcons.has(iconSrc);

type SkillItem = { icon: string; name: string };
type SkillCategory = {
	title: string;
	icon: React.ComponentType<{ className?: string }>;
	items: SkillItem[];
};

const skillsConfig: SkillCategory[] = [
	{
		title: 'Frontend',
		icon: Layout,
		items: [
			{ icon: ReactIcon, name: 'React' },
			{ icon: NextIcon, name: 'Next.js' },
			{ icon: TailwindIcon, name: 'Tailwind CSS' },
			{ icon: ReduxIcon, name: 'Redux' },
			{ icon: TypescriptIcon, name: 'TypeScript' },
			{ icon: JavascriptIcon, name: 'JavaScript' },
		],
	},
	{
		title: 'Backend',
		icon: Server,
		items: [
			{ icon: NodeIcon, name: 'Node.js' },
			{ icon: ExpressIcon, name: 'Express' },
			{ icon: FlaskIcon, name: 'Flask' },
			{ icon: PythonIcon, name: 'Python' },
			{ icon: FastApiIcon, name: 'FastAPI' },
		],
	},
	{
		title: 'Database',
		icon: Database,
		items: [
			{ icon: MongodbIcon, name: 'MongoDB' },
			{ icon: PostgresqlIcon, name: 'PostgreSQL' },
			{ icon: MysqlIcon, name: 'MySQL' },
			{ icon: RedisIcon, name: 'Redis' },
		],
	},
	{
		title: 'Cloud & DevOps',
		icon: Cloud,
		items: [
			{ icon: AwsIcon, name: 'AWS' },
			{ icon: AzureIcon, name: 'Azure' },
			{ icon: DockerIcon, name: 'Docker' },
			{ icon: NginxIcon, name: 'NGINX' },
			{ icon: VercelIcon, name: 'Vercel' },
		],
	},
];

const allSkills = skillsConfig.flatMap((c) => c.items);

export default function SkillsSection() {
	const sectionRef = useTrackSection({ sectionId: SectionId.SKILLS });
	const { resolvedTheme } = useTheme();
	const isDark = resolvedTheme === 'dark';

	const iconClass = (src: string) =>
		`h-7 w-7 object-contain ${
			isDark && isDarkIcon(src) ? 'brightness-0 invert' : ''
		}`;

	return (
		<section id='skills' ref={sectionRef} className='py-20 sm:py-28'>
			<div className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
				<div className='mb-12 text-center'>
					<p className='mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-brand'>
						Skills
					</p>
					<h2 className='font-display text-3xl font-bold sm:text-4xl'>
						My technical <span className='text-gradient-accent'>toolbox</span>
					</h2>
					<p className='mx-auto mt-3 max-w-2xl text-muted-foreground'>
						Technologies and tools I use to build robust, scalable applications.
					</p>
				</div>

				<div className='grid gap-6 md:grid-cols-2'>
					{skillsConfig.map((category) => {
						const Icon = category.icon;
						return (
							<div
								key={category.title}
								className='rounded-2xl border border-border bg-card/70 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-brand/40'
							>
								<div className='mb-5 flex items-center gap-3'>
									<div className='grid h-10 w-10 place-items-center rounded-lg bg-brand/10 text-brand'>
										<Icon className='h-5 w-5' />
									</div>
									<h3 className='font-display text-lg font-semibold'>
										{category.title}
									</h3>
								</div>

								<div className='grid grid-cols-3 gap-3 sm:grid-cols-4'>
									{category.items.map((item) => (
										<div
											key={item.name}
											className='group flex flex-col items-center gap-2 rounded-lg p-2 transition-colors hover:bg-secondary/60'
										>
											<div className='grid h-12 w-12 place-items-center rounded-xl border border-border bg-background transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-brand/50 group-hover:shadow-lg group-hover:shadow-brand/10'>
												<Image
													src={item.icon}
													alt={item.name}
													width={28}
													height={28}
													className={iconClass(item.icon)}
												/>
											</div>
											<span className='text-center text-xs font-medium leading-tight text-muted-foreground transition-colors group-hover:text-foreground'>
												{item.name}
											</span>
										</div>
									))}
								</div>
							</div>
						);
					})}
				</div>

				{/* Marquee strip */}
				<div className='relative mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]'>
					<div
						className='flex w-max animate-marquee items-center gap-10'
						style={{ ['--marquee-duration' as string]: '35s' }}
					>
						{[...allSkills, ...allSkills].map((item, i) => (
							<Image
								key={`${item.name}-${i}`}
								src={item.icon}
								alt=''
								aria-hidden='true'
								width={32}
								height={32}
								className={`h-8 w-8 flex-shrink-0 object-contain opacity-50 grayscale transition hover:opacity-100 hover:grayscale-0 ${
									isDark && isDarkIcon(item.icon) ? 'brightness-0 invert' : ''
								}`}
							/>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
