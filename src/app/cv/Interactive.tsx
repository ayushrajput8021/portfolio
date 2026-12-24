'use client';

import { useEffect, useState, useRef } from 'react';
import { useDisclosure } from './useDisclosure';
import { installReferenceReveals } from './reveals';
import {
	ArrowUpRight,
	ArrowRight,
	Check,
	Copy,
	Menu,
	X,
	ChevronRight,
	GitBranch,
	GitCommitHorizontal,
	GitPullRequest,
	Rocket,
	Activity,
	MessagesSquare,
	CalendarClock,
	Smartphone,
	Workflow,
} from 'lucide-react';
import Image from 'next/image';
import photo from '../images/avatar.jpeg';
import { GITHUB_URL, GMAIL_URL } from '../utils/constants';
import { CaseNotes, productCases } from './ProductCases';

export function MenuButton() {
	const { open, close, trigger, panel } = useDisclosure();
	return (
		<div className='cv-menu'>
			<button {...trigger} aria-label={open ? 'Close menu' : 'Open menu'}>
				{open ? <X /> : <Menu />}
			</button>
			<nav {...panel} aria-label='Mobile' onClick={close}>
				<a href='#work'>Work</a>
				<a href='#experience'>Experience</a>
				<a href='#skills'>Skills</a>
				<a href='#contact'>Get in touch</a>
			</nav>
		</div>
	);
}

export function CopyEmail() {
	const [status, setStatus] = useState('');
	const timer = useRef<ReturnType<typeof setTimeout>>();
	useEffect(() => () => clearTimeout(timer.current), []);
	async function copy() {
		try {
			await navigator.clipboard.writeText(GMAIL_URL);
			setStatus('Copied');
		} catch {
			setStatus('Select the address to copy');
		}
		clearTimeout(timer.current);
		timer.current = setTimeout(() => setStatus(''), 3000);
	}
	return (
		<button onClick={copy} aria-live='polite'>
			<span key={status}>
				{status === 'Copied' ? <Check /> : <Copy />}
				{status || 'Copy email'}
			</span>
		</button>
	);
}

export function Brief() {
	const [choice, setChoice] = useState(0);
	const tool = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const root = tool.current?.closest<HTMLElement>('.cv');
		if (root) return installReferenceReveals(root);
	}, []);
	return (
		<div ref={tool} className='brief-tool' data-ui>
			<div role='group' aria-label='Explore my work'>
				{productCases.map(({ name: label }, i) => (
					<button key={label} aria-pressed={choice === i} onClick={() => setChoice(i)}>
						{label}
					</button>
				))}
			</div>
			<div className='brief-answers' aria-live='polite' aria-atomic='true'>
				{productCases.map((answer, i) => (
					<article key={answer.id} aria-hidden={choice !== i}>
						<p>{answer.source}</p>
						<h2>{answer.title}</h2>
						<CaseNotes item={answer} />
					</article>
				))}
			</div>
			<a href={`#${productCases[choice].id}`}>
				See what I delivered <ArrowUpRight />
			</a>
		</div>
	);
}

const stages = [
	{
		icon: GitBranch,
		name: 'Scope',
		summary: 'What should change for the user?',
		body: 'I take the founder’s request and work back to one user action. I agree on what the first version should do and what can wait.',
	},
	{
		icon: GitCommitHorizontal,
		name: 'Build',
		summary: 'What does the smallest working version need?',
		body: 'I connect the interface, data model and API around that action. For AI features I check the output against examples before widening the scope.',
	},
	{
		icon: GitPullRequest,
		name: 'Review',
		summary: 'Does it solve the original problem?',
		body: 'I put the working flow in front of the founder, collect feedback and adjust the parts that get in the way.',
	},
	{
		icon: Rocket,
		name: 'Deploy',
		summary: 'How will this reach users?',
		body: 'I own the release as well as the code. I configure the environment, deploy the change and check the live user flow.',
	},
	{
		icon: Activity,
		name: 'Operate',
		summary: 'What happens after launch?',
		body: 'I stay responsible for the feature in production. I handle issues, bring feedback back to the founder and decide what to change next.',
	},
];

export function Console() {
	const [active, setActive] = useState(0);
	const stage = stages[active];
	return (
		<div className='pipeline' data-ui>
			<div className='window-title'>
				<GitBranch /> Feature lifecycle
			</div>
			<div className='stages' role='group' aria-label='Explore my process'>
				{stages.map(({ icon: Icon, name }, i) => (
					<button key={name} aria-pressed={i === active} onClick={() => setActive(i)}>
						<Icon />
						{name}
					</button>
				))}
			</div>
			<div className='readout' aria-live='polite'>
				<p>{stage.summary}</p>
				<p>{stage.body}</p>
			</div>
			<button className='next-stage' onClick={() => setActive((active + 1) % stages.length)}>
				{stages[(active + 1) % stages.length].name}
				<ArrowRight />
			</button>
		</div>
	);
}

const answers = [
	[
		'What can I hand you?',
		'A problem or a rough feature idea. I’ll scope it with you, build it across the stack, deploy it and keep it running.',
	],
	[
		'How do you use AI?',
		'I built a hotel concierge that searches hotel documents, answers guest questions and asks for confirmation before sending a paid order to staff.',
	],
	[
		'What have you shipped?',
		'I worked on patient and staff apps published on iOS, deployed an elder-care scheduling backend and helped roll out automated feedback surveys in primary care.',
	],
	[
		'How do we start?',
		'Email me the problem and who’s running into it. We can start by figuring out the smallest useful release together.',
	],
];

export function Interview() {
	const [selected, setSelected] = useState(0);
	return (
		<div className='interview-ui' data-ui>
			<div className='conversation'>
				<Image alt='' src={photo} width={44} height={44} />
				Ayush Rajput
			</div>
			<div aria-live='polite'>
				<p className='question'>{answers[selected][0]}</p>
				<p className='answer'>{answers[selected][1]}</p>
			</div>
			<div role='group' aria-label='Choose another question'>
				{answers.map(
					([question], i) =>
						selected !== i && (
							<button key={question} onClick={() => setSelected(i)}>
								{question}
								<ChevronRight />
							</button>
						),
				)}
			</div>
		</div>
	);
}

const skills = [
	{
		name: 'Coding agents',
		icon: Workflow,
		tools: 'Claude Code · MCP · Azure DevOps · Git',
		title: 'One brief across four codebases',
		example: [
			['Code reviews', '224', 'Agent playbook'],
			['One feature', '4 repos', '4 pull requests'],
		],
		story: 'I built coding agents around lessons from 224 past pull requests. In one trial, the agents worked out which changes depended on each other, checked the feature against the brief and opened four pull requests for human review.',
	},
	{
		name: 'Applied AI',
		icon: MessagesSquare,
		tools: 'Python · FastAPI · pgvector · Agentic RAG',
		title: 'What if the only match ranks 11th?',
		example: [
			['Top 10 results', 'Rank 11', 'Missed'],
			['All trips', '≤ 6 days', 'Found'],
		],
		story: 'A traveller has six days off. A chatbot reading the top ten results could miss the only trek that fits. I used AI to turn itineraries and price tables into a validated catalogue. My agent filters every trip by date, city and duration with SQL, then checks the original pages for details like meals.',
	},
	{
		name: 'Backend',
		icon: CalendarClock,
		tools: 'TypeScript · Node.js · NestJS · PostgreSQL',
		title: 'Two bookings. One caregiver.',
		example: [
			['Office A', '9 am', 'Visit booked'],
			['Office B', '9 am', 'Slot taken'],
		],
		story: 'I reproduced a double booking with two simultaneous requests. Using Prisma and PostgreSQL, I made the second booking wait and recheck the slot before saving. This was one of 13 bugs I found and fixed through integration testing.',
	},
	{
		name: 'Web & mobile',
		icon: Smartphone,
		tools: 'React · Next.js · React Native · Expo · Firebase',
		title: 'The phone went offline mid-visit.',
		example: [
			['Voice note', 'Offline', 'Saved on phone'],
			['Back online', 'Sync', 'Notes sent'],
		],
		story: 'I built the caregiver app to hold photos, voice notes and location updates on the phone until it reconnects. It sends them in the order they were captured. A repeated check-in still counts as one visit.',
	},
	{
		name: 'Cloud & tracing',
		icon: Activity,
		tools: 'Azure Functions · AWS · Redis · Docker',
		title: 'Where did the call go wrong?',
		example: [
			['Call starts', 'A17', 'Received'],
			['Next service', 'A17', 'Send failed'],
		],
		story: 'I carried a call ID across services so engineers could trace a failed call in Grafana. I added support for sending logs to Loki and converted 1,241 log statements across 47 Azure Functions into searchable fields.',
	},
];

export function Skills() {
	const [selected, select] = useState(0);
	return (
		<section id='skills' aria-labelledby='skills-title'>
			<h2 id='skills-title'>Skills <em>in action</em></h2>
			<div className='skill-index' role='group' aria-label='Choose a skill to explore'>
				{skills.map(({ name, icon: Icon, tools }, i) => (
					<button key={name} aria-pressed={selected === i} onClick={() => select(i)}>
						<Icon aria-hidden />
						<span>{name}<small>{tools}</small></span>
						<ChevronRight aria-hidden />
					</button>
				))}
			</div>
			<div className='skill-page' aria-live='polite' aria-atomic='true'>
				{skills.map((skill, i) => (
					<article key={skill.name} aria-hidden={selected !== i}>
						<h3>{skill.title}</h3>
						<div className='skill-sketch' role='group' aria-label='Illustrative example'>
							{skill.example.map(([from, label, to]) => (
								<div key={from}>
									<span>{from}</span>
									<span className='skill-arrow'>
										{label}
										<svg viewBox='0 0 112 18' fill='none' stroke='currentColor' aria-hidden>
											<path d='M2 12 Q45 4 108 10 M96 2 L109 10 L95 16' strokeLinecap='round' />
										</svg>
									</span>
									<span>{to}</span>
								</div>
							))}
						</div>
						<p>{skill.story}</p>
						<small>{skill.tools}</small>
					</article>
				))}
			</div>
			<div className='skill-links'>
				<a href={GITHUB_URL + '/codejudge'}>CodeJudge on GitHub <ArrowUpRight /></a>
				<a href='https://www.npmjs.com/package/node-genie'>Node Genie on npm <ArrowUpRight /></a>
			</div>
		</section>
	);
}
