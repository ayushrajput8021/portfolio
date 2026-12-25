import { CalendarDays, Clock3, MessagesSquare } from 'lucide-react';

export const productCases = [
	{
		id: 'queue',
		name: 'Clinics',
		icon: Clock3,
		source: 'Clinic queue · Two published iOS apps',
		title: 'When should I leave for the clinic?',
		need: '“You’re fifth in line” doesn’t help much when the doctor is running late and you’re still at home.',
		owned: 'I built a queue that accounts for emergencies, walk-ins and doctor breaks. The patient app uses travel time to suggest when to leave.',
		benefit: 'Patients can follow the queue from home, even without installing the app.',
		product: 'MediQueue',
		status: 'Two iOS apps published in June 2026',
		stack: 'React Native · Firebase',
		note: 'I built the patient and staff apps. During a long consultation, the next patient’s turn kept slipping with every refresh. I fixed the estimate by using the actual start time of the visit in progress. The same estimate now tells patients when to leave home.',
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
		note: 'I built the AI concierge and staff app so a repeated “yes” won’t send a second order. But how do you catch a chatbot that says “Order confirmed” when the kitchen has no order? I wrote tests that replay the conversation and check whether the system actually created the order.',
		links: [['Explore the Snooz platform', 'https://snooz.work/']],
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
		note: 'Two visits can fit on a calendar and still be miles apart. I built the scheduling dashboard to block double bookings, but only warn when travel time looks tight. I also built the caregiver app, which lets staff record visit notes offline.',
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
