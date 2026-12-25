import { CalendarDays, Clock3, MessagesSquare } from 'lucide-react';

export const productCases = [
	{
		id: 'queue',
		name: 'Clinics',
		icon: Clock3,
		source: 'Clinic queue · Two published iOS apps',
		title: 'When should I leave for the clinic?',
		need: '“You’re fifth in line” doesn’t help much when the doctor is running late and you’re still at home.',
		owned: 'I built a queue that adjusts for walk-ins, emergencies and breaks. The app factors in travel time to suggest when to leave.',
		benefit: 'Patients can follow the queue from home, even without installing the app.',
		product: 'MediQueue',
		status: 'Two iOS apps published in June 2026',
		stack: 'React Native · Firebase',
		note: 'I took over as the sole developer for the patient app, staff app and backend. During long consultations, each refresh pushed the next patient’s turn further back. I fixed the estimate by timing the visit from when it actually started.',
		attribution: 'The App Store lists Sahil Gupta, who provided the initial code. I handled both iOS submissions.',
		links: [
			['Patient app on the App Store', 'https://apps.apple.com/in/app/mediqueue/id6763985254'],
			['Staff app on the App Store', 'https://apps.apple.com/in/app/mediqueue-staff/id6762550556'],
		],
		interview: 'How can patients tell when to leave home if the doctor is running late?',
		demo: 'Clinic tracker',
		scenario: 'You live 20 minutes away. What if the doctor takes a break?',
		action: 'Add a 15-minute break',
		rows: [
			['Estimated turn', '10:30 am', '10:45 am'],
			['Leave home at', '10:10 am', '10:25 am'],
		],
	},
	{
		id: 'orders',
		name: 'Hotels',
		icon: MessagesSquare,
		source: 'AI concierge · Hotel pilot',
		title: 'One breakfast. Two confirmations.',
		need: 'A guest orders breakfast on WhatsApp and replies “yes” twice. How many orders should reach the kitchen?',
		owned: 'I built an AI concierge that checks the guest, confirms the price and passes a single order to staff.',
		benefit: 'Guests can order in the same chat where they asked about the menu.',
		product: 'Snooz',
		status: 'Hotel pilot on WhatsApp',
		stack: 'Python · FastAPI · Redis',
		note: 'I built the WhatsApp concierge and staff app for a hotel pilot. A chatbot can say “Order confirmed” without sending anything to the kitchen. I wrote tests that replay the chat and check that even two replies of “yes” create exactly one order.',
		attribution: null,
		links: [],
		interview: 'Can guests order room service through WhatsApp?',
		demo: 'Room service',
		scenario: 'The guest has checked the price for one breakfast. Send the same confirmation twice.',
		action: 'Send “yes” twice',
		rows: [
			['Guest replies', 'Waiting', '2 replies'],
			['Kitchen queue', 'No orders', '1 breakfast'],
		],
	},
	{
		id: 'shifts',
		name: 'Home care',
		icon: CalendarDays,
		source: 'Home care · Scheduling',
		title: 'Who gets the last available slot?',
		need: 'Two coordinators see the same caregiver free at 9 am. Both are about to promise that visit to a family.',
		owned: 'I built a calendar that makes the second booking wait until the first is saved, then checks the slot again.',
		benefit: 'Only one family gets the slot. The other coordinator can arrange cover.',
		product: 'ShashiCare',
		status: 'Scheduling dashboard deployed',
		stack: 'Next.js · NestJS · PostgreSQL',
		note: 'I rebuilt the scheduling dashboard, backend and caregiver app as the sole developer. The calendar blocks double bookings. When travel time looks tight, the calendar warns the coordinator and lets them decide.',
		attribution: null,
		links: [['Explore ShashiCare', 'https://shashicare.com/']],
		interview: 'How do we keep two coordinators from booking the same caregiver?',
		demo: 'Care schedule',
		scenario: 'Two coordinators try to book the same caregiver for different families at 9 am.',
		action: 'Book both visits',
		rows: [
			['First coordinator', '9 am free', '9 am booked'],
			['Second coordinator', '9 am free', 'Slot taken'],
		],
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
				<dt>Benefit</dt>
				<dd>{item.benefit}</dd>
			</div>
		</dl>
	);
}
