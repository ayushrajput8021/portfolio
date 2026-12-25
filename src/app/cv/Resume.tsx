import Image from 'next/image';
import { ArrowDown, ArrowUp, ArrowUpRight, Github, Linkedin, MapPin, Mail } from 'lucide-react';
import portrait from '../images/ayush-delhi.webp';
import photo from '../images/avatar.jpeg';
import { GITHUB_URL, LINKEDIN_URL, GMAIL_URL } from '../utils/constants';
import { Brief, Console, Interview, MenuButton, CopyEmail, Skills } from './Interactive';
import { editions, type Edition, type Design } from './designs';
import { BriefEdition } from './BriefEdition';
import { productCases } from './ProductCases';
import './editions.css';

const email = 'mailto:' + GMAIL_URL;

// Continuous employment since June 2024. Concurrent contracts don't add extra months.
function experienceDuration(today: Date) {
	const elapsed = (today.getUTCFullYear() - 2024) * 12 + today.getUTCMonth() - 5;
	const years = Math.floor(elapsed / 12);
	const months = elapsed % 12;
	return [
		years && `${years} year${years === 1 ? '' : 's'}`,
		months && `${months} month${months === 1 ? '' : 's'}`,
	]
		.filter(Boolean)
		.join(' and ');
}

function Header({ design, edition }: { design: Design; edition?: Edition }) {
	return (
		<header>
			<a href='#hero' className='brand'>
				{design !== 'portrait' && design !== 'letter' && edition !== 'draft' && (
					<Image src={photo} alt='' width={42} priority height={42} />
				)}
				Ayush Rajput
			</a>
			<nav aria-label='Sections'>
				<a href='#work'>Work</a>
				<a href='#experience'>Experience</a>
				<a href='#skills'>Skills</a>
			</nav>
			<a className='touch' href='#contact'>
				Get in touch <ArrowUpRight />
			</a>
			<MenuButton />
		</header>
	);
}

function Explore({ children }: { children: string }) {
	return (
		<a className='explore' href='#work'>
			<span>
				<ArrowDown />
			</span>
			{children}
		</a>
	);
}

function Opening({ design }: { design: Design }) {
	switch (design) {
		case 'portrait':
			return (
				<>
					<div className='intro'>
						<h1>
							Full-stack <br />
							product engineer.
						</h1>
						<p>
							I’m Ayush Rajput. I take a founder’s brief, build the product and stay responsible for it
							after launch.
						</p>
						<Explore>See what I’ve shipped</Explore>
					</div>
					<Image
						src={portrait}
						className='engraving'
						alt='Illustration of Ayush Rajput at his laptop in New Delhi'
						priority
						unoptimized
					/>
				</>
			);
		case 'brief':
			return (
				<>
					<div className='intro'>
						<h1>
							Full-stack <br />
							product engineer.
						</h1>
						<p>
							I have <strong>{experienceDuration(new Date())} of experience</strong> building web and mobile apps.
							My freelance work includes two published iOS apps for clinics and an AI concierge for a hotel pilot.
						</p>
						<Explore>See my work</Explore>
					</div>
					<Brief />
					<div className='facts'>
						<p>
							Freelance work <strong>5 products</strong>
						</p>
						<p>
							Specialty <strong>Web &amp; mobile</strong>
						</p>
						<p>
							Based in <strong>New Delhi</strong>
						</p>
					</div>
				</>
			);
		case 'console':
			return (
				<>
					<div className='intro'>
						<h1>
							From scope <br />
							to production.
						</h1>
						<p>
							I’m Ayush, a full-stack product engineer. Here’s how I own a feature from the first founder call
							through release.
						</p>
						<Explore>Explore my work</Explore>
					</div>
					<Console />
				</>
			);
		case 'interview':
			return (
				<>
					<div className='intro'>
						<h1>
							Interview me <br />
							in a minute.
						</h1>
						<p>
							I’m Ayush, a full-stack product engineer in Delhi. Pick a question to see what I can take off a
							founder’s plate.
						</p>
						<Explore>Read my résumé</Explore>
					</div>
					<Interview />
				</>
			);
		case 'letter':
			return (
				<article className='note'>
					<div className='postmark'>
						<Image src={photo} alt='Ayush Rajput' width={120} height={120} priority />
						<span>New Delhi, India</span>
					</div>
					<h1>Dear founder,</h1>
					<p>
						What’s the feature you keep putting off because you’d have to manage the whole thing yourself?
					</p>
					<p>
						I’m Ayush, a full-stack product engineer. Tell me where your users get stuck. I’ll scope a first
						version with you, write the code and stay responsible for it after launch.
					</p>
					<div className='signoff'>
						<span>Ayush Rajput</span>
						<Explore>See what I’ve shipped</Explore>
					</div>
				</article>
			);
	}
}

const experience = [
	[
		'Dec 2025 – Present',
		'Full Stack Developer, QuantumLoop Technologies',
		'I help define requirements and build features for QuantumLoop’s upcoming NHS consultation tool, including patient identity checks before staff send messages.',
	],
	[
		'2026 · Freelance',
		'Full Stack Developer, Parangat Technologies',
		'Across five projects, I built mobile apps and backend services and handled app releases. For a women’s health app, I built a voice assistant that turns a recording in English or Hinglish into entries the user can review, save and undo.',
	],
	[
		'Promoted Jun 2025',
		'Full Stack Developer, IntelliSQR',
		'I published an EV charger-sharing app on iOS and Android, built the backend for a field sales team and led a migration from Azure to AWS.',
	],
	[
		'Jun 2024 – Jun 2025',
		'Associate Full Stack Developer, IntelliSQR',
		'I built an e-commerce backend with Razorpay subscriptions and WhatsApp replies, then deployed it on Azure with Docker and Nginx.',
	],
];

const contracts = [
	[
		'Jan – Aug 2025',
		'Freelance developer',
		'I moved a PostgreSQL application to Drizzle ORM and reworked React and Node.js code to handle larger datasets.',
	],
	[
		'Oct 2024 – Jan 2025',
		'Upwork developer',
		'I took a financial dashboard from Figma to a working React and Node.js app, deployed it on the client’s VM and wrote the handover guide.',
	],
];

function Work({ edition }: { edition?: Edition }) {
	return (
		<section id='work'>
			<h2>{edition ? editions[edition].work : 'What I delivered'}</h2>
			<p>Selected freelance projects through Parangat Technologies in 2026.</p>
			<div className='work-list'>
				{productCases.map(({ id, product, status, stack, note, links, attribution }) => (
					<article id={id} key={id} data-reveal='rise'>
						<div>
							<h3>{product}</h3>
							<span className='work-status'>{status}</span>
							<span className='work-status'>{stack}</span>
						</div>
						<div>
							<p>{note}</p>
							{attribution && <span className='work-status'>{attribution}</span>}
							<div className='work-links'>
								{links.map(([label, href]) => (
									<a key={href} href={href}>{label} <ArrowUpRight aria-hidden /></a>
								))}
							</div>
						</div>
					</article>
				))}
			</div>
		</section>
	);
}

function RoleList({ roles, reveal = false }: { roles: typeof experience; reveal?: boolean }) {
	return (
		<ol>
			{roles.map(([date, role, body]) => (
				<li key={date}>
					<span>{date}</span>
					<div data-reveal={reveal ? 'slide' : undefined}>
						<h3>{role}</h3>
						<p>{body}</p>
					</div>
				</li>
			))}
		</ol>
	);
}

function Experience({ heading = 'Experience', brief }: { heading?: string; brief?: boolean }) {
	const history = brief ? experience : [...experience, ...contracts];
	return (
		<section id='experience'>
			<div className='current-role'>
				<h2>{heading}</h2>
				<p>
					I started in e-commerce in 2024. Today I work full-time on healthcare software at QuantumLoop. Alongside that role, I took on freelance projects through Parangat Technologies.
				</p>
				<a href={LINKEDIN_URL}>
					View LinkedIn <ArrowUpRight />
				</a>
			</div>
			<div className='role-history'>
				<RoleList roles={history} reveal />
				{brief && (
					<details className='contract-history' open>
						<summary>Other freelance work</summary>
						<RoleList roles={contracts} />
					</details>
				)}
			</div>
		</section>
	);
}

function Contact() {
	return (
		<footer id='contact'>
			<h2>What are you building?</h2>
			<p>Send me a sketch, a problem or a rough brief. Include your timeline so I can tell you where I can help and when I’m available.</p>
			<div className='contact-links'>
				<a href={email}>
					<Mail />
					{GMAIL_URL}
				</a>
				<CopyEmail />
			</div>
			<div className='end-links'>
				<a href={GITHUB_URL}>
					GitHub <ArrowUpRight />
				</a>
				<a href={LINKEDIN_URL}>
					LinkedIn <ArrowUpRight />
				</a>
				<a href='#hero'>
					Back to top <ArrowUp />
				</a>
			</div>
		</footer>
	);
}

export default function Resume({
	design,
	edition,
	preview = false,
}: {
	design: Design;
	edition?: Edition;
	preview?: boolean;
}) {
	return (
		<div className={'cv ' + design + (edition ? ' edition ' + edition : '') + (preview ? ' preview' : '')}>
			<div id='hero' />
			<a className='skip-link' href='#main-content'>Skip to content</a>
			<Header design={design} edition={edition} />
			<main id='main-content' tabIndex={-1}>
				<section className='opening' aria-label='Introduction'>
					<div className='composition'>
						{edition ? (
							<BriefEdition edition={edition} experience={experienceDuration(new Date())} />
						) : (
							<Opening design={design} />
						)}
					</div>
					<div className='byline'>
						<span>
							<MapPin /> New Delhi, India
						</span>
						<div>
							<a href={GITHUB_URL} aria-label='GitHub'>
								<Github /> GitHub
							</a>
							<a href={LINKEDIN_URL} aria-label='LinkedIn'>
								<Linkedin /> LinkedIn
							</a>
						</div>
					</div>
				</section>
				<Work edition={edition} />
				{design === 'console' || edition === 'lab' ? (
					<>
						<Skills />
						<Experience brief={design === 'brief'} />
					</>
				) : (
					<>
						<Experience
							brief={design === 'brief'}
							heading={edition === 'chat' ? 'Where have I worked?' : undefined}
						/>
						<Skills />
					</>
				)}
			</main>
			<Contact />
		</div>
	);
}
