import { useEffect, useId, useRef, useState } from 'react';

export function useDisclosure() {
	const [open, setOpen] = useState(false);
	const toggle = useRef<HTMLButtonElement>(null);
	const id = useId();

	function close() {
		setOpen(false);
		toggle.current?.focus({ preventScroll: true });
	}

	useEffect(() => {
		if (!open) return;
		const container = toggle.current?.parentElement;
		const dismiss = (event: Event) => {
			if (!container?.contains(event.target as Node)) setOpen(false);
		};
		const escape = (event: KeyboardEvent) => {
			if (event.key === 'Escape') close();
		};
		document.addEventListener('pointerdown', dismiss);
		document.addEventListener('focusin', dismiss);
		document.addEventListener('keydown', escape);
		return () => {
			document.removeEventListener('pointerdown', dismiss);
			document.removeEventListener('focusin', dismiss);
			document.removeEventListener('keydown', escape);
		};
	}, [open]);

	return {
		open,
		close,
		trigger: {
			ref: toggle,
			'aria-expanded': open,
			'aria-controls': id,
			onClick: () => setOpen(!open),
		},
		panel: {
			id,
			'aria-hidden': !open,
			className: 'cv-disclosure',
			// Closing takes 140ms. Remove the links from tab order immediately.
			ref: (node: HTMLElement | null) => {
				if (node) node.inert = !open;
			},
		},
	};
}
