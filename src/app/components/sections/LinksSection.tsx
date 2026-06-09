'use client';

import { useTrackSection } from '@/app/hooks/useTrackSection';
import { SectionId } from '@/app/services/appwrite';
import { useState } from 'react';

// Platform-specific button styling function
export const getLinkButtonStyles = (platform: string) => {
	const styles = {
		container: '',
		icon: '',
		text: '',
	};

	switch (platform) {
		case 'GitHub':
			styles.container =
				'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-800 dark:hover:border-gray-300';
			styles.icon =
				'text-gray-800 dark:text-gray-200 group-hover:text-black dark:group-hover:text-white';
			styles.text =
				'text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white';
			break;
		case 'LinkedIn':
		case 'Gmail':
		case 'Twitter':
		case 'Upwork':
		case 'Resume':
			styles.container =
				'bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 hover:border-gray-400 dark:hover:border-gray-600';
			styles.icon =
				'text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100';
			styles.text =
				'text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white';
			break;
		default:
			styles.container =
				'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800';
			styles.icon =
				'text-gray-600 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200';
			styles.text =
				'text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white';
	}

	return styles;
};

export default function ContactSection() {
	const sectionRef = useTrackSection({ sectionId: SectionId.CONTACT });
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		message: '',
	});
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [submitStatus, setSubmitStatus] = useState<{
		type: 'success' | 'error' | null;
		message: string;
	}>({ type: null, message: '' });

	const handleInputChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsSubmitting(true);
		setSubmitStatus({ type: null, message: '' });

		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(formData),
			});

			const result = await response.json();

			if (response.ok) {
				setSubmitStatus({
					type: 'success',
					message: "Message sent successfully! I'll get back to you soon.",
				});
				// Reset form
				setFormData({ name: '', email: '', message: '' });
			} else {
				setSubmitStatus({
					type: 'error',
					message: result.error || 'Failed to send message. Please try again.',
				});
			}
		} catch (error) {
			console.error('Error submitting form:', error);
			setSubmitStatus({
				type: 'error',
				message: 'Network error. Please try again later.',
			});
		} finally {
			setIsSubmitting(false);
		}
	};

	const inputStyles =
		'w-full rounded-lg border border-border bg-background/60 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 transition-all duration-300 focus:border-brand/60 focus:outline-none focus:ring-2 focus:ring-brand/30';

	return (
		<section id='contact' ref={sectionRef} className='py-20 sm:py-28'>
			<div className='mx-auto max-w-2xl px-4 sm:px-6 lg:px-8'>
				<div className='mb-10 text-center'>
					<p className='mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-brand'>
						Contact
					</p>
					<h2 className='font-display text-3xl font-bold sm:text-4xl'>
						Let&apos;s build something{' '}
						<span className='text-gradient-accent'>great</span>
					</h2>
					<p className='mx-auto mt-3 max-w-xl text-muted-foreground'>
						Have a project in mind or want to collaborate? Drop me a message and
						I&apos;ll get back to you soon.
					</p>
				</div>

				<div className='glow-accent rounded-2xl border border-border bg-card/70 p-6 backdrop-blur-sm sm:p-8'>
					<form onSubmit={handleSubmit} className='space-y-4'>
						<div className='grid gap-4 sm:grid-cols-2'>
							<div>
								<label
									htmlFor='name'
									className='mb-1.5 block text-xs font-medium text-muted-foreground'
								>
									Name
								</label>
								<input
									type='text'
									id='name'
									name='name'
									value={formData.name}
									onChange={handleInputChange}
									required
									className={inputStyles}
									placeholder='Your name'
								/>
							</div>
							<div>
								<label
									htmlFor='email'
									className='mb-1.5 block text-xs font-medium text-muted-foreground'
								>
									Email
								</label>
								<input
									type='email'
									id='email'
									name='email'
									value={formData.email}
									onChange={handleInputChange}
									required
									className={inputStyles}
									placeholder='you@example.com'
								/>
							</div>
						</div>

						<div>
							<label
								htmlFor='message'
								className='mb-1.5 block text-xs font-medium text-muted-foreground'
							>
								Message
							</label>
							<textarea
								id='message'
								name='message'
								value={formData.message}
								onChange={handleInputChange}
								required
								rows={4}
								className={`${inputStyles} resize-y`}
								placeholder='Tell me about your project...'
							/>
						</div>

						{submitStatus.type && (
							<div
								className={`rounded-lg border p-3 text-xs font-medium ${
									submitStatus.type === 'success'
										? 'border-brand/30 bg-brand/10 text-brand'
										: 'border-destructive/40 bg-destructive/10 text-destructive'
								}`}
							>
								{submitStatus.message}
							</div>
						)}

						<button
							type='submit'
							disabled={isSubmitting}
							className='w-full rounded-lg bg-gradient-to-r from-brand to-brand-secondary py-2.5 px-6 text-sm font-semibold text-brand-foreground shadow-lg shadow-brand/20 transition-all duration-300 hover:shadow-brand/40 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50'
						>
							{isSubmitting ? 'Sending...' : 'Send message'}
						</button>
					</form>

					<p className='mt-4 text-center text-xs text-muted-foreground'>
						Or find me on social — links in the footer below.
					</p>
				</div>
			</div>
		</section>
	);
}
