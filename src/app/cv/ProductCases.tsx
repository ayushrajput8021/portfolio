import { BriefcaseBusiness, Mail, Zap } from 'lucide-react';
import { GITHUB_URL } from '../utils/constants';

// The work is from Ayush’s résumé. Follow-up questions and demos explore
// decisions he would make next, without claiming measured results.
export const productCases = [
	{
		id: 'charging',
		name: 'EV charging',
		icon: Zap,
		source: 'IntelliSQR · React Native',
		title: 'Peer-to-peer EV charging',
		need: 'Owners can list a charger they’re willing to share. Drivers can find one nearby.',
		owned: 'I built the React Native app and published it on the App Store and Google Play.',
		next: 'I’d check how often a driver finds a charger but can’t plug in.',
		interview: 'What did you own on the EV charging app?',
		answer:
			'I built the app for both sides. Owners could share their chargers and drivers could find one nearby. I took it through both app stores.',
		followUp:
			'I’d want to hear from drivers who found a charger but couldn’t use it. A map pin alone doesn’t tell us whether the trip worked.',
		demo: 'Charger finder',
		issue: 'The nearest charger doesn’t fit the driver’s car.',
		change: 'Match the plug first, then sort compatible chargers by distance.',
		check:
			'Track failed charging visits alongside searches that return no results.',
	},
	{
		id: 'sales',
		name: 'Field sales',
		icon: BriefcaseBusiness,
		source: 'IntelliSQR · Node.js and PostgreSQL',
		title: 'A sales app for field teams',
		need: 'Sales reps use the app to manage leads, track sales and find training material between visits.',
		owned: 'I designed the PostgreSQL schema and built the Node.js backend for the mobile app.',
		next: 'I’d check whether a rep can pick up a lead where a teammate left off.',
		interview: 'How did you support a sales team working in the field?',
		answer:
			'I designed the data model and built the Node.js backend. Reps could manage leads, track sales and access training from their phones.',
		followUp:
			'I’d sit with two reps during a handoff. Can the second rep see what the first promised and when to call back?',
		demo: 'Sales handoff',
		issue: 'A rep logs a call offline. Their teammate still sees it as overdue.',
		change:
			'Save the call on the phone. When the connection returns, retry with the same call ID to prevent duplicates.',
		check: 'Disconnect one phone during sync, then reconnect it. Both phones should show exactly one call.',
	},
	{
		id: 'spam',
		name: 'Spam filter',
		icon: Mail,
		source: 'Personal project · Python and FastAPI',
		title: 'Email spam classification',
		need: 'The challenge is catching junk mail while keeping legitimate messages in the inbox.',
		owned: 'I built a Python classifier and served its predictions through a FastAPI endpoint.',
		next: 'I’d review legitimate mail flagged as spam before changing the cutoff.',
		interview: 'How would you know whether your spam filter was good enough?',
		answer:
			'I built the classifier and served it through FastAPI. I’d test it on real mail and spam separately.',
		followUp:
			'A missed invoice can cost more than a stray ad. I’d review false positives first, then check how much spam gets through at a safer cutoff.',
		demo: 'Inbox review',
		issue: 'A legitimate invoice lands in spam.',
		change: 'Send borderline messages to a review queue where users can restore them.',
		check:
			'Run the same labeled emails through both versions. Count missed spam and wrongly flagged mail separately.',
	},
] as const;

export type ProductCase = (typeof productCases)[number];

export function CaseNotes({ item }: { item: ProductCase }) {
	return (
		<dl className='case-notes'>
			<div>
				<dt>Need</dt>
				<dd>{item.need}</dd>
			</div>
			<div>
				<dt>My role</dt>
				<dd>{item.owned}</dd>
			</div>
			<div>
				<dt>Next</dt>
				<dd>{item.next}</dd>
			</div>
		</dl>
	);
}

export function evidenceLink(item: ProductCase) {
	return item.id === 'spam'
		? { href: GITHUB_URL + '/spam-email', label: 'View classifier code' }
		: { href: '#experience', label: 'View experience' };
}
