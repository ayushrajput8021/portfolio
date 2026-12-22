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
} from 'lucide-react';
import Image from 'next/image';
import photo from '../images/avatar.jpeg';
import { GMAIL_URL } from '../utils/constants';
import { CaseNotes, productCases, evidenceLink } from './ProductCases';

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
	const evidence = evidenceLink(productCases[choice]);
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
			<a href={evidence.href}>
				{evidence.label} <ArrowUpRight />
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
		'I’ve connected Gemini to a Telegram bot and built a spam classifier with Python and FastAPI. I’m interested in where AI fits into the rest of a product.',
	],
	[
		'What have you shipped?',
		'A peer-to-peer charging app on iOS and Android, a backend for field sales teams and a subscription checkout. I also led an Azure to AWS migration.',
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
