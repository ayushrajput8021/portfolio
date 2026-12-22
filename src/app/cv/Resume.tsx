import Image from 'next/image';
import { ArrowDown, ArrowUp, ArrowUpRight, Github, Linkedin, MapPin, Mail } from 'lucide-react';
import portrait from '../images/ayush-delhi.webp';
import photo from '../images/avatar.jpeg';
import { GITHUB_URL, LINKEDIN_URL, GMAIL_URL } from '../utils/constants';
import { Brief, Console, Interview, MenuButton, CopyEmail } from './Interactive';
import { editions, type Edition, type Design } from './designs';
import { BriefEdition } from './BriefEdition';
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

function Header({ design }: { design: Design }) {
	return (
		<header>
			<a href='#hero' className='brand'>
				{design !== 'portrait' && design !== 'letter' && (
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
							AI engineer.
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
							AI engineer.
						</h1>
						<p>
							At IntelliSQR, I turn user feedback into changes across mobile, backend and cloud
							infrastructure. I stay responsible for them in production.
						</p>
						<Explore>See my work</Explore>
					</div>
					<Brief />
					<div className='facts'>
						<p>
							Company <strong>IntelliSQR</strong>
						</p>
						<p>
							Experience <strong>{experienceDuration(new Date())}</strong>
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
							I’m Ayush, a full-stack AI engineer. Here’s how I own a feature from the first founder call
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
							I’m Ayush, a full-stack AI engineer in Delhi. Pick a question to see what I can take off a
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
						I’m Ayush, a full-stack AI engineer. Tell me where your users get stuck. I’ll scope a first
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

const work = [
	[
		'Product decisions',
		'When a founder brings me feedback, my first job is to narrow it down. What should a user be able to do when we ship? What can wait?',
	],
	[
		'Mobile delivery',
		'I built a React Native app where drivers can share and find EV chargers. I took it through release on both the App Store and Google Play.',
	],
	[
		'Cloud migration',
		'I led a move from Azure to AWS. I set up compute on EC2 and Lambda, with S3 for storage and CloudFront for delivery.',
	],
];

// Keep employment records shared. Frame the same three projects in the voice of each edition.
const workByEdition: Record<Edition, string[][]> = {
	field: [
		[
			'Subscriptions',
			'I integrated Razorpay for monthly subscriptions and used the WhatsApp API to automate replies to customers.',
		],
		[
			'Mobile releases',
			'I built a React Native app for sharing and finding EV chargers, then took it through review on the App Store and Google Play.',
		],
		[
			'Cloud migration',
			'I led a move from Azure to AWS, setting up EC2 and Lambda for compute, S3 for storage and CloudFront for delivery.',
		],
	],
	lab: [
		[
			'Recurring payments',
			'I built the e-commerce backend in Node.js and PostgreSQL and connected it to Razorpay for monthly billing.',
		],
		[
			'iOS and Android',
			'I built an EV charger-sharing app in React Native and shipped it to the App Store and Google Play.',
		],
		['Azure to AWS', 'I led the migration and configured EC2, Lambda, S3 and CloudFront.'],
	],
	chat: [
		[
			'What did you build for e-commerce?',
			'I built the backend in Node.js and PostgreSQL. I integrated Razorpay for monthly subscriptions and automated customer replies through WhatsApp.',
		],
		[
			'Have you shipped mobile?',
			'Yes. I built a React Native app that helps drivers share EV chargers. I also handled both the App Store and Google Play releases.',
		],
		[
			'And infrastructure?',
			'I led an Azure to AWS migration. I set up the compute layer on EC2 and Lambda, with S3 and CloudFront for files and delivery.',
		],
	],
	deck: [
		[
			'Payments',
			'I added monthly billing through Razorpay to an e-commerce platform and automated customer replies through WhatsApp.',
		],
		[
			'Mobile',
			'I built an EV charging app in React Native and shipped it on the App Store and Google Play.',
		],
		['Cloud', 'I led the move from Azure to AWS and set up EC2, Lambda, S3 and CloudFront.'],
	],
	draft: [
		[
			'Moving from Azure to AWS',
			'I led the migration. I set up EC2 and Lambda to run the application, S3 to store files and CloudFront to deliver them.',
		],
		[
			'Monthly billing',
			'I integrated Razorpay subscriptions into an e-commerce platform and connected the WhatsApp API to automate replies to customers.',
		],
		[
			'Deploying services on Azure',
			'I set up a CI/CD pipeline to deploy Docker containers to an Azure VM and configured Nginx to route requests to each service.',
		],
	],
};

const employment = [
	[
		'Jun 2025 to present',
		'Full Stack Developer, IntelliSQR',
		'I designed the PostgreSQL schema and built the Node.js backend for a field team to manage leads, track sales and access training material.',
	],
	[
		'Jun 2024 to Jun 2025',
		'Associate Full Stack Developer, IntelliSQR',
		'I built the Node.js and PostgreSQL backend for an e-commerce platform and managed its deployment on Azure.',
	],
];

const contracts = [
	[
		'Jan to Aug 2025',
		'Freelance developer',
		'I moved a PostgreSQL application to Drizzle ORM and reworked React and Node.js code to handle larger datasets.',
	],
	[
		'Oct 2024 to Jan 2025',
		'Upwork developer',
		'I took a financial dashboard from Figma to a working React and Node.js app, deployed it on the client’s VM and wrote the handover guide.',
	],
];

function Work({ edition, brief }: { edition?: Edition; brief: boolean }) {
	const examples = brief ? workByEdition[edition ?? 'field'] : work;
	return (
		<section id='work'>
			<h2>{edition ? editions[edition].work : 'What I’ve owned'}</h2>
			<div className='work-list'>
				{examples.map(([name, body]) => (
					<article key={name} data-reveal='rise'>
						<h3>{name}</h3>
						<p>{body}</p>
					</article>
				))}
			</div>
		</section>
	);
}

function RoleList({ roles, reveal = false }: { roles: typeof employment; reveal?: boolean }) {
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
	const history = brief ? employment : [employment[0], ...contracts, employment[1]];
	return (
		<section id='experience'>
			<div className='current-role'>
				<h2>{heading}</h2>
				<p>
					I joined IntelliSQR as an associate developer in June 2024. Today I work directly with our founder
					to decide which problems to solve. I build and deploy each change, then review user feedback to
					see how it worked.
				</p>
				<a href={LINKEDIN_URL}>
					View LinkedIn <ArrowUpRight />
				</a>
			</div>
			<div className='role-history'>
				<RoleList roles={history} reveal />
				{brief && (
					<details className='contract-history'>
						<summary>Additional contract experience</summary>
						<RoleList roles={contracts} />
					</details>
				)}
			</div>
		</section>
	);
}

function Skills({ heading = 'Applied AI' }: { heading?: string }) {
	return (
		<section id='skills'>
			<div>
				<h2>{heading}</h2>
				<p>
					I connected Gemini to a Telegram bot that explains algorithms. For email filtering, I built a
					classifier and served it through a FastAPI endpoint.
				</p>
				<a href={GITHUB_URL + '/EducatedJokerBot'}>
					Gemini for Telegram <ArrowUpRight />
				</a>
				<a href={GITHUB_URL + '/spam-email'}>
					Spam classifier <ArrowUpRight />
				</a>
			</div>
			<dl>
				<div data-reveal='settle'>
					<dt>AI &amp; APIs</dt>
					<dd>Gemini API, Python, FastAPI</dd>
				</div>
				<div data-reveal='settle'>
					<dt>Interfaces</dt>
					<dd>React, Next.js, React Native, TypeScript</dd>
				</div>
				<div data-reveal='settle'>
					<dt>Backend</dt>
					<dd>Node.js, PostgreSQL, MongoDB, Redis</dd>
				</div>
				<div data-reveal='settle'>
					<dt>Deployment</dt>
					<dd>AWS, Azure, Docker, Nginx, CI/CD</dd>
				</div>
			</dl>
		</section>
	);
}

function Contact({ heading = 'What are you building?' }: { heading?: string }) {
	return (
		<footer id='contact'>
			<h2>{heading}</h2>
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
			<Header design={design} />
			<main>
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
				<Work edition={edition} brief={design === 'brief'} />
				{design === 'console' || edition === 'lab' ? (
					<>
						<Skills heading={edition && 'Tools & code'} />
						<Experience brief={design === 'brief'} />
					</>
				) : (
					<>
						<Experience
							brief={design === 'brief'}
							heading={edition === 'chat' ? 'Where have I worked?' : undefined}
						/>
						<Skills heading={edition === 'chat' ? 'Can I see the code?' : undefined} />
					</>
				)}
			</main>
			<Contact heading={design === 'brief' ? 'Get in touch' : undefined} />
		</div>
	);
}
