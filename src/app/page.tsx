import Resume from './cv/Resume';
import { description, editions, paletteProps, title } from './cv/designs';

export const metadata = { title, description };

export default function Home() {
	return (
		<div {...paletteProps(editions.draft.palette)}>
			<Resume design='brief' edition='draft' />
		</div>
	);
}
