'use client';

import { useState, useEffect } from 'react';
import { type Experience } from '@/app/data/experiences';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Textarea } from '@/app/components/ui/textarea';
import { Label } from '@/app/components/ui/label';
import { Switch } from '@/app/components/ui/switch';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/app/components/ui/select';
import { X, Upload, Trash2, Plus } from 'lucide-react';
import Image from 'next/image';
import { slugify } from '@/app/utils/slug';

interface ExperienceFormProps {
	experience: Experience | null;
	onClose: () => void;
	onSuccess: () => void;
	sessionToken: string;
}

const emptyExperience: Experience = {
	id: '',
	role: '',
	company: '',
	timeline: '',
	type: 'On-site',
	location: '',
	description: '',
	subDescriptions: [],
	logo: '',
	current: false,
	priority: 1,
	wantToShow: true,
};

export default function ExperienceForm({
	experience,
	onClose,
	onSuccess,
	sessionToken,
}: ExperienceFormProps) {
	const [formData, setFormData] = useState<Experience>(emptyExperience);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [uploading, setUploading] = useState(false);

	useEffect(() => {
		if (experience) setFormData({ ...emptyExperience, ...experience });
	}, [experience]);

	const set = <K extends keyof Experience>(key: K, value: Experience[K]) =>
		setFormData((prev) => ({ ...prev, [key]: value }));

	const handleInputChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
		const files = e.target.files;
		if (!files || files.length === 0) return;
		setUploading(true);
		try {
			const fd = new FormData();
			fd.append('files', files[0]);
			fd.append('folder', 'experience');
			const res = await fetch('/api/upload', {
				method: 'POST',
				headers: { Authorization: `Bearer ${sessionToken}` },
				body: fd,
			});
			if (res.ok) {
				const data = await res.json();
				if (data.urls?.[0]) set('logo', data.urls[0]);
			} else {
				alert('Failed to upload logo');
			}
		} catch (error) {
			console.error('Error uploading logo:', error);
			alert('Failed to upload logo');
		} finally {
			setUploading(false);
		}
	};

	const updateBullet = (i: number, value: string) => {
		const next = [...formData.subDescriptions];
		next[i] = value;
		set('subDescriptions', next);
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsSubmitting(true);
		try {
			const id =
				formData.id ||
				slugify(`${formData.role}-${formData.company}`) ||
				slugify(formData.role);

			const payload: Experience = {
				...formData,
				id,
				subDescriptions: formData.subDescriptions.filter((s) => s.trim()),
			};

			const url = experience
				? `/api/experiences/${encodeURIComponent(experience.id)}`
				: '/api/experiences';
			const method = experience ? 'PUT' : 'POST';

			const res = await fetch(url, {
				method,
				headers: {
					'Content-Type': 'application/json',
					Authorization: `Bearer ${sessionToken}`,
				},
				body: JSON.stringify(payload),
			});

			if (res.ok) {
				onSuccess();
			} else {
				const data = await res.json();
				alert(`Error: ${data.error}`);
			}
		} catch (error) {
			console.error('Error submitting form:', error);
			alert('Failed to save experience');
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className='rounded-lg border border-gray-200 bg-white p-6 shadow-md dark:border-gray-700 dark:bg-gray-800'>
			<div className='mb-6 flex items-center justify-between'>
				<h2 className='text-2xl font-bold text-gray-900 dark:text-white'>
					{experience ? 'Edit Experience' : 'Add New Experience'}
				</h2>
				<button
					onClick={onClose}
					className='text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
				>
					<X className='h-6 w-6' />
				</button>
			</div>

			<form onSubmit={handleSubmit} className='space-y-6'>
				<div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
					<div>
						<Label htmlFor='role'>Role / Title *</Label>
						<Input
							id='role'
							name='role'
							value={formData.role}
							onChange={handleInputChange}
							required
							placeholder='Full Stack Developer'
							className='mt-1'
						/>
					</div>
					<div>
						<Label htmlFor='company'>Company *</Label>
						<Input
							id='company'
							name='company'
							value={formData.company}
							onChange={handleInputChange}
							required
							placeholder='IntelliSQR'
							className='mt-1'
						/>
					</div>
				</div>

				<div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
					<div>
						<Label htmlFor='timeline'>Timeline *</Label>
						<Input
							id='timeline'
							name='timeline'
							value={formData.timeline}
							onChange={handleInputChange}
							required
							placeholder='June 2025 - Ongoing'
							className='mt-1'
						/>
					</div>
					<div>
						<Label htmlFor='type'>Type *</Label>
						<Select
							value={formData.type}
							onValueChange={(value) => set('type', value)}
						>
							<SelectTrigger className='mt-1'>
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value='On-site'>On-site</SelectItem>
								<SelectItem value='Remote'>Remote</SelectItem>
								<SelectItem value='Hybrid'>Hybrid</SelectItem>
								<SelectItem value='Freelance'>Freelance</SelectItem>
							</SelectContent>
						</Select>
					</div>
					<div>
						<Label htmlFor='location'>Location *</Label>
						<Input
							id='location'
							name='location'
							value={formData.location}
							onChange={handleInputChange}
							required
							placeholder='New Delhi, India'
							className='mt-1'
						/>
					</div>
				</div>

				<div>
					<Label htmlFor='description'>Summary *</Label>
					<Textarea
						id='description'
						name='description'
						value={formData.description}
						onChange={handleInputChange}
						required
						rows={3}
						className='mt-1'
					/>
				</div>

				{/* Bullet points */}
				<div>
					<div className='mb-2 flex items-center justify-between'>
						<Label>Detail bullets</Label>
						<Button
							type='button'
							variant='outline'
							size='sm'
							onClick={() =>
								set('subDescriptions', [...formData.subDescriptions, ''])
							}
						>
							<Plus className='mr-1 h-3 w-3' /> Add
						</Button>
					</div>
					<p className='mb-2 text-xs text-gray-500 dark:text-gray-400'>
						Tip: text before the first colon (:) is bolded on the site.
					</p>
					{formData.subDescriptions.length === 0 ? (
						<p className='text-xs text-gray-500 dark:text-gray-400'>
							No detail bullets yet.
						</p>
					) : (
						<div className='space-y-2'>
							{formData.subDescriptions.map((bullet, i) => (
								<div key={i} className='flex gap-2'>
									<Textarea
										value={bullet}
										rows={2}
										onChange={(e) => updateBullet(i, e.target.value)}
										placeholder='Achievement or responsibility'
									/>
									<button
										type='button'
										onClick={() =>
											set(
												'subDescriptions',
												formData.subDescriptions.filter((_, idx) => idx !== i)
											)
										}
										className='shrink-0 rounded-md border border-gray-200 px-2 text-red-500 hover:bg-red-50 dark:border-gray-700 dark:hover:bg-red-950'
									>
										<Trash2 className='h-4 w-4' />
									</button>
								</div>
							))}
						</div>
					)}
				</div>

				{/* Logo */}
				<div>
					<Label>Company logo</Label>
					<div className='mt-2 flex items-center gap-4'>
						<div className='relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-100 dark:border-gray-700 dark:bg-gray-900'>
							{formData.logo ? (
								<Image
									src={formData.logo}
									alt='Company logo'
									fill
									className='object-cover'
								/>
							) : (
								<div className='grid h-full w-full place-items-center text-xs text-gray-400'>
									None
								</div>
							)}
						</div>
						<label className='cursor-pointer'>
							<div className='flex items-center gap-2 rounded-md bg-gray-100 px-4 py-2 text-gray-700 transition-colors hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'>
								<Upload className='h-4 w-4' />
								<span className='text-sm'>
									{uploading ? 'Uploading...' : 'Upload logo'}
								</span>
							</div>
							<input
								type='file'
								accept='image/*'
								onChange={handleLogoUpload}
								disabled={uploading}
								className='hidden'
							/>
						</label>
						{formData.logo && (
							<button
								type='button'
								onClick={() => set('logo', '')}
								className='text-sm text-red-500 hover:underline'
							>
								Remove
							</button>
						)}
					</div>
				</div>

				{/* Settings */}
				<div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
					<div>
						<Label htmlFor='priority'>Priority</Label>
						<Input
							id='priority'
							name='priority'
							type='number'
							min='1'
							value={formData.priority}
							onChange={(e) =>
								set('priority', parseInt(e.target.value, 10) || 1)
							}
							className='mt-1'
						/>
						<p className='mt-1 text-xs text-gray-500 dark:text-gray-400'>
							Lower = shown first.
						</p>
					</div>
					<div className='flex items-center justify-between rounded-lg border border-gray-200 p-4 dark:border-gray-700'>
						<Label htmlFor='current'>Current role</Label>
						<Switch
							id='current'
							checked={!!formData.current}
							onCheckedChange={(checked) => set('current', checked)}
						/>
					</div>
					<div className='flex items-center justify-between rounded-lg border border-gray-200 p-4 dark:border-gray-700'>
						<Label htmlFor='wantToShow'>Show on site</Label>
						<Switch
							id='wantToShow'
							checked={formData.wantToShow}
							onCheckedChange={(checked) => set('wantToShow', checked)}
						/>
					</div>
				</div>

				<div className='flex justify-end gap-4 border-t border-gray-200 pt-4 dark:border-gray-700'>
					<Button type='button' variant='outline' onClick={onClose}>
						Cancel
					</Button>
					<Button
						type='submit'
						disabled={isSubmitting || uploading}
						className='bg-gray-900 text-white hover:bg-black dark:bg-gray-100 dark:text-black dark:hover:bg-white'
					>
						{isSubmitting
							? 'Saving...'
							: experience
							? 'Update Experience'
							: 'Create Experience'}
					</Button>
				</div>
			</form>
		</div>
	);
}
