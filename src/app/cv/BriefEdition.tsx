'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import {
	ArrowDownRight,
	ArrowLeft,
	ArrowRight,
	ChevronRight,
	MessagesSquare,
	RefreshCw,
} from 'lucide-react';
import type { Edition } from './designs';
import { installReferenceReveals } from './reveals';
import { CaseNotes, productCases, type ProductCase } from './ProductCases';
import portrait from '../images/ayush-delhi.webp';
import avatar from '../images/avatar.jpeg';

type Choice = { index: number; choose: (i: number) => void; experience: string };

function Choices({ index, choose }: Pick<Choice, 'index' | 'choose'>) {
	return (
		<div className='topics' role='group' aria-label='Explore my work'>
			{productCases.map(({ id, name, icon: Icon }, i) => (
				<button key={id} aria-pressed={i === index} onClick={() => choose(i)}>
					<Icon />
					{name}
					<ChevronRight />
				</button>
			))}
		</div>
	);
}

function Evidence({ item }: { item: ProductCase }) {
	return (
		<a className='text-link' href={`#${item.id}`}>
			See what I delivered <ArrowDownRight />
		</a>
	);
}

function FieldNotes(props: Choice) {
	const item = productCases[props.index];
	return (
		<>
			<div className='intro'>
				<h1>
					Full-stack <em>product engineer.</em>
				</h1>
				<p>
					I have <strong>{props.experience} of experience</strong> building apps for businesses. Here’s how care teams, hotels and clinics use my work.
				</p>
				<a className='text-link' href='#work'>
					See my work <ArrowDownRight />
				</a>
			</div>
			<Image
				className='field-portrait'
				src={portrait}
				priority
				unoptimized
				alt='Ayush working at his laptop in New Delhi'
			/>
			<div className='field-book' data-ui>
				<Choices {...props} />
				<div aria-live='polite'>
					<article key={item.id} className='edition-answer'>
						<div>
							<span>{item.source}</span>
							<h2>{item.title}</h2>
							<Evidence item={item} />
						</div>
						<CaseNotes item={item} />
					</article>
				</div>
			</div>
		</>
	);
}

// Illustrative scenarios with fictional inputs, independent of client systems.
function Demo({ item }: { item: ProductCase }) {
	const [active, setActive] = useState(false);
	return (
		<>
			<p>{item.scenario}</p>
			<dl aria-live='polite' aria-atomic='true' data-updated={active}>
				{item.rows.map(([label, before, after]) => (
					<div key={label}>
						<dt>{label}</dt>
						<dd>{active ? after : before}</dd>
					</div>
				))}
			</dl>
			<button onClick={() => setActive(!active)}>
				{active ? <RefreshCw /> : <ArrowRight />}
				{active ? 'Reset example' : item.action}
			</button>
		</>
	);
}

function Lab(props: Choice) {
	const item = productCases[props.index];
	return (
		<>
			<div className='intro'>
				<h1>
					Try it
					<br />
					<em>out.</em>
				</h1>
				<p>
					I have <strong>{props.experience} of experience</strong> building apps. Try these examples with fictional data.
				</p>
				<Choices {...props} />
			</div>
			<div className='demo' data-ui>
				<div className='demo-head'>
					<strong>{item.demo}</strong>
					<span>Example</span>
				</div>
				<div className='demo-body edition-answer' key={item.id}>
					<div className='demo-line'>
						<item.icon /> {item.name}
					</div>
					<Demo item={item} />
				</div>
			</div>
			<div aria-live='polite' className='lab-answer'>
				<article key={item.id} className='edition-answer'>
					<h2>{item.title}</h2>
					<CaseNotes item={item} />
					<Evidence item={item} />
				</article>
			</div>
		</>
	);
}

function Conversation(props: Choice) {
	const item = productCases[props.index];
	return (
		<>
			<div className='intro'>
				<h1>
					How I<br />
					<em>work.</em>
				</h1>
				<p>
					I have <strong>{props.experience} of experience</strong> building apps. Pick a topic to see what I’ve built for founders.
				</p>
				<Choices {...props} />
			</div>
			<div className='chat-window' data-ui>
				<div>
					<MessagesSquare /> Sample interview
				</div>
				<div aria-live='polite'>
					<div className='thread edition-answer' key={item.id}>
						<span>Founder</span>
						<p>{item.interview}</p>
						<span>
							<Image src={avatar} alt='' width={28} height={28} />
							Ayush
						</span>
						<p>{item.owned}</p>
						<p>{item.benefit}</p>
					</div>
				</div>
				<Evidence item={item} />
			</div>
		</>
	);
}

function Deck({ index, choose, experience }: Choice) {
	const item = productCases[index];
	return (
		<>
			<div className='intro'>
				<h1>
					My
					<br /> <em>work.</em>
				</h1>
				<p>
					I’m a product engineer in New Delhi with <strong>{experience} of experience</strong>. Here are three products I built with founders.
				</p>
				<a href='#experience' className='action'>
					View experience <ArrowDownRight />
				</a>
			</div>
			<div className='stacked' data-ui>
				<div className='card-face'>
					<div className='deck-tools'>
						<span>
							Freelance · {index + 1} / {productCases.length}
						</span>
						{[-1, 1].map((step) => (
							<button
								key={step}
								aria-label={step < 0 ? 'Previous case' : 'Next case'}
								onClick={() => choose((index + step + productCases.length) % productCases.length)}
							>
								{step < 0 ? <ArrowLeft /> : <ArrowRight />}
							</button>
						))}
					</div>
					<div aria-live='polite'>
						<article className='edition-answer' key={item.id}>
							<h2>{item.title}</h2>
							<CaseNotes item={item} />
						</article>
					</div>
				</div>
				<Choices index={index} choose={choose} />
			</div>
		</>
	);
}

function Notebook(props: Choice) {
	const item = productCases[props.index];
	return (
		<>
			<div className='intro'>
				<h1>
					Full-stack <em>product engineer.</em>
				</h1>
				<p>
					I’m Ayush. I’ve spent <strong>{props.experience}</strong> building web and mobile apps.
					I’ve worked with founders on five products, including a clinic queue and an AI concierge.
				</p>
			</div>
			<div className='spread' data-ui>
				<div className='draft-input'>
					<Choices {...props} />
					<div className='examples' aria-live='polite'>
						{productCases.map(example => (
							<article key={example.id} className='example' aria-hidden={item !== example}>
								<span>{example.source}</span>
								<h2>{example.title}</h2>
								<p>{example.need}</p>
								<p>{example.owned}</p>
							</article>
						))}
					</div>
					<Evidence item={item} />
				</div>
				<div className='draft-plan'>
					<div className='demo-title'>
						<h2>{item.demo}</h2>
						<span>Simulation</span>
					</div>
					<Demo key={item.id} item={item} />
				</div>
			</div>
		</>
	);
}

const layouts = { field: FieldNotes, lab: Lab, chat: Conversation, deck: Deck, draft: Notebook };

export function BriefEdition({ edition, experience }: { edition: Edition; experience: string }) {
	const [index, choose] = useState(0);
	const root = useRef<HTMLDivElement>(null);
	const Layout = layouts[edition];
	useEffect(() => {
		const page = root.current?.closest<HTMLElement>('.cv');
		if (page) return installReferenceReveals(page);
	}, []);
	return (
		<div ref={root} className='edition-page'>
			<Layout index={index} choose={choose} experience={experience} />
		</div>
	);
}
