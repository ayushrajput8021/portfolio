'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import {
	ArrowDownRight,
	ArrowLeft,
	ArrowRight,
	ArrowUpRight,
	Check,
	ChevronRight,
	CloudOff,
	Mail,
	MessagesSquare,
	RefreshCw,
	Zap,
} from 'lucide-react';
import type { Edition } from './designs';
import { installReferenceReveals } from './reveals';
import { CaseNotes, evidenceLink, productCases, type ProductCase } from './ProductCases';
import portrait from '../images/ayush-delhi.webp';
import avatar from '../images/avatar.jpeg';

type Choice = { index: number; choose: (i: number) => void };

function Choices({ index, choose }: Choice) {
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
	const { href, label } = evidenceLink(item);
	return (
		<a className='text-link' href={href}>
			{label} {href.startsWith('#') ? <ArrowDownRight /> : <ArrowUpRight />}
		</a>
	);
}

function FieldNotes(props: Choice) {
	const item = productCases[props.index];
	return (
		<>
			<div className='intro'>
				<h1>
					Full-stack <em>AI engineer.</em>
				</h1>
				<p>
					At IntelliSQR, I work on the app drivers use to find EV chargers and the systems field teams use
					to track sales. I own features through release and beyond.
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

// These are interactive examples of proposed improvements, using local sample data.
function Demo({ id }: { id: ProductCase['id'] }) {
	const [active, setActive] = useState(false);
	if (id === 'charging') {
		return (
			<>
				<div className='demo-line'>
					<Zap /> Nearby chargers
				</div>
				<p>Your car takes a Type 2 plug.</p>
				<button className='filter-plugs' aria-pressed={active} onClick={() => setActive(!active)}>
					{active && <Check />} Type 2 only
				</button>
				<ul aria-live='polite'>
					{[
						['Garden Lane', 'CCS', '0.4'],
						['Market Road', 'Type 2', '1.2'],
						['North Gate', 'Type 2', '2.1'],
					]
						.filter(([, plug]) => !active || plug === 'Type 2')
						.map(([place, plug, km]) => (
							<li key={place}>
								{place}
								<small>
									{plug} · {km} km
								</small>
							</li>
						))}
				</ul>
			</>
		);
	}
	if (id === 'sales') {
		return (
			<>
				<div className='demo-line'>
					{active ? (
						<>
							<Check /> Synced
						</>
					) : (
						<>
							<CloudOff /> Offline
						</>
					)}
				</div>
				<p>Call completed at 10:15 am</p>
				<dl aria-live='polite'>
					<div>
						<dt>My phone</dt>
						<dd>{active ? 'Saved to the server' : 'Saved on this device'}</dd>
					</div>
					<div>
						<dt>Teammate’s phone</dt>
						<dd>{active ? 'Call completed at 10:15 am' : 'Call still due'}</dd>
					</div>
				</dl>
				<button onClick={() => setActive(!active)}>
					<RefreshCw />
					{active ? 'Reset example' : 'Reconnect and sync'}
				</button>
			</>
		);
	}
	return (
		<>
			<div className='demo-line' aria-live='polite'>
				<Mail />
				{active ? 'Inbox' : 'Spam folder'}
			</div>
			<p>Invoice for your last order</p>
			<dl>
				<div>
					<dt>Model prediction</dt>
					<dd>Spam</dd>
				</div>
				<div>
					<dt>Review status</dt>
					<dd aria-live='polite'>{active ? 'Restored and flagged for review' : 'Waiting for review'}</dd>
				</div>
			</dl>
			<button onClick={() => setActive(!active)}>
				{active ? 'Undo' : 'Move to inbox'} <ArrowRight />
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
					After
					<br />
					<em>launch.</em>
				</h1>
				<p>
					I’m a full-stack AI engineer. Try three examples of how I’d test improvements to software I’ve
					built.
				</p>
				<Choices {...props} />
			</div>
			<div className='demo' data-ui>
				<div className='demo-head'>
					<strong>{item.demo}</strong>
					<span>Example</span>
				</div>
				<div className='demo-body edition-answer' key={item.id}>
					<Demo id={item.id} />
				</div>
			</div>
			<div aria-live='polite' className='lab-answer'>
				<article key={item.id} className='edition-answer'>
					<h2>{item.issue}</h2>
					<dl className='case-notes'>
						<div>
							<dt>My work</dt>
							<dd>{item.owned}</dd>
						</div>
						<div>
							<dt>What I’d change</dt>
							<dd>{item.change}</dd>
						</div>
						<div>
							<dt>How I’d test it</dt>
							<dd>{item.check}</dd>
						</div>
					</dl>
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
					I’m a full-stack AI engineer at IntelliSQR. Pick a topic to see what I built and how I’d decide
					what to fix next.
				</p>
				<Choices {...props} />
			</div>
			<div className='chat-window' data-ui>
				<div>
					<MessagesSquare /> Sample interview
				</div>
				<div aria-live='polite'>
					<div className='thread edition-answer' key={item.id}>
						<span>Hiring manager</span>
						<p>{item.interview}</p>
						<span>
							<Image src={avatar} alt='' width={28} height={28} />
							Ayush
						</span>
						<p>{item.answer}</p>
						<p>{item.followUp}</p>
					</div>
				</div>
				<Evidence item={item} />
			</div>
		</>
	);
}

function Deck({ index, choose }: Choice) {
	const item = productCases[index];
	return (
		<>
			<div className='intro'>
				<h1>
					My
					<br /> <em>work.</em>
				</h1>
				<p>
					I’m a full-stack AI engineer in Delhi. I’ve shipped a mobile app, built a sales backend and led a
					cloud migration at IntelliSQR.
				</p>
				<a href='#experience' className='action'>
					View experience <ArrowDownRight />
				</a>
			</div>
			<div className='stacked' data-ui>
				<div className='card-face'>
					<div className='deck-tools'>
						<span>
							{item.id === 'spam' ? 'Personal' : 'IntelliSQR'} · {index + 1} / {productCases.length}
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

function Notebook({ experience, ...props }: Choice & { experience: string }) {
	const item = productCases[props.index];
	return (
		<>
			<div className='intro'>
				<h1>
					Full-stack <em>AI engineer.</em>
				</h1>
				<p>
					I have <strong>{experience} of experience</strong> at IntelliSQR. I’ve shipped an EV charging app,
					built a backend for field sales and led a migration from Azure to AWS.
				</p>
			</div>
			<div className='spread' data-ui>
				<div className='draft-input'>
					<Choices {...props} />
					<div className='example' aria-live='polite'>
						<span>{item.source}</span>
						<h2>{item.title}</h2>
						<p>{item.need}</p>
						<p>{item.owned}</p>
					</div>
					<Evidence item={item} />
				</div>
				<div className='draft-plan' aria-live='polite'>
					<article key={item.id} className='edition-answer'>
						<h2>What I’d test next</h2>
						<dl className='case-notes'>
							<div>
								<dt>A case to consider</dt>
								<dd>{item.issue}</dd>
							</div>
							<div>
								<dt>My approach</dt>
								<dd>{item.change}</dd>
							</div>
							<div>
								<dt>How I’d verify it</dt>
								<dd>{item.check}</dd>
							</div>
						</dl>
						<span>Ayush Rajput</span>
					</article>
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
