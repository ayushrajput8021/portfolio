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
		noteTitle: 'A clinic queue you can follow from home',
		note: 'I built the patient and staff apps, both published on the App Store. The tricky part was deciding who goes next when a walk-in is already waiting and an earlier booking is still on the way. The queue uses arrival times and clinical priority to work that out.',
		interview: 'How can patients tell when to leave home if the doctor is running late?',
		demo: 'Clinic tracker',
		scenario: 'You live 20 minutes from the clinic. What happens to your plans if the doctor takes a break?',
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
		noteTitle: 'From a WhatsApp chat to room service',
		note: 'For a hotel pilot, I built an AI concierge and a staff app. How do you catch a chatbot that says “Order confirmed” when the kitchen has no order? I wrote tests that replay the conversation and check whether the system actually created the order.',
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
		owned: 'I built a shared calendar that checks availability again as each booking is saved, even when both arrive together.',
		benefit: 'Only one family gets the slot. The other coordinator can arrange cover.',
		noteTitle: 'A voice note for the family',
		note: 'I built the caregiver app and the agency’s scheduling dashboard. After a visit, a caregiver can record a voice note offline. Once the phone reconnects, the app turns the recording into a short WhatsApp update for the family.',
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
