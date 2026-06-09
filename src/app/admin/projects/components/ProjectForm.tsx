'use client';

import { useState, useEffect } from 'react';
import type { Project } from '@/app/components/sections/ProjectSection';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Textarea } from '@/app/components/ui/textarea';
import { Label } from '@/app/components/ui/label';
import { Switch } from '@/app/components/ui/switch';
import {
	Tabs,
	TabsContent,
	TabsList,
	TabsTrigger,
} from '@/app/components/ui/tabs';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/app/components/ui/select';
import { X, Upload, Trash2, Plus, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { slugify } from '@/app/utils/slug';

interface ProjectFormProps {
	project: Project | null;
	onClose: () => void;
	onSuccess: () => void;
	sessionToken: string;
}

const emptyProject: Project = {
	title: '',
	description: '',
	url: '',
	githubUrl: '',
	image: [],
	tech: [],
	isVertical: false,
	priority: 1,
	type: 'Full Stack Projects',
	status: 'live',
	isFeatured: false,
	wantToShow: true,
	slug: '',
	year: '',
	role: '',
	longDescription: '',
	problem: '',
	approach: '',
	results: [],
	highlights: [],
	metrics: [],
};

export default function ProjectForm({
	project,
	onClose,
	onSuccess,
	sessionToken,
}: ProjectFormProps) {
	const [formData, setFormData] = useState<Project>(emptyProject);
	const [techInput, setTechInput] = useState('');
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [uploadingImages, setUploadingImages] = useState(false);

	useEffect(() => {
		if (project) {
			// Merge so older projects missing the new fields still get defaults.
			setFormData({ ...emptyProject, ...project });
		}
	}, [project]);

	const set = <K extends keyof Project>(key: K, value: Project[K]) =>
		setFormData((prev) => ({ ...prev, [key]: value }));

	const handleInputChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleAddTech = () => {
		const t = techInput.trim();
		if (t && !formData.tech.includes(t)) {
			set('tech', [...formData.tech, t]);
			setTechInput('');
		}
	};

	const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
		const files = e.target.files;
		if (!files || files.length === 0) return;

		setUploadingImages(true);
		try {
			const fd = new FormData();
			Array.from(files).forEach((file) => fd.append('files', file));
			fd.append('folder', 'projects');

			const response = await fetch('/api/upload', {
				method: 'POST',
				headers: { Authorization: `Bearer ${sessionToken}` },
				body: fd,
			});

			if (response.ok) {
				const data = await response.json();
				set('image', [...formData.image, ...data.urls]);
			} else {
				alert('Failed to upload images');
			}
		} catch (error) {
			console.error('Error uploading images:', error);
			alert('Failed to upload images');
		} finally {
			setUploadingImages(false);
		}
	};

	const moveImage = (index: number, dir: -1 | 1) => {
		const next = [...formData.image];
		const target = index + dir;
		if (target < 0 || target >= next.length) return;
		[next[index], next[target]] = [next[target], next[index]];
		set('image', next);
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsSubmitting(true);

		try {
			// Normalize: clean empty list entries, derive slug if blank.
			const payload: Project = {
				...formData,
				slug: (formData.slug || slugify(formData.title)).trim(),
				results: (formData.results ?? []).filter((r) => r.trim()),
				highlights: (formData.highlights ?? []).filter((h) => h.trim()),
				metrics: (formData.metrics ?? []).filter(
					(m) => m.value.trim() || m.label.trim()
				),
			};

			const url = project
				? `/api/projects/${encodeURIComponent(project.title)}`
				: '/api/projects';
			const method = project ? 'PUT' : 'POST';

			const response = await fetch(url, {
				method,
				headers: {
					'Content-Type': 'application/json',
					Authorization: `Bearer ${sessionToken}`,
				},
				body: JSON.stringify(payload),
			});

			if (response.ok) {
				onSuccess();
			} else {
				const data = await response.json();
				alert(`Error: ${data.error}`);
			}
		} catch (error) {
			console.error('Error submitting form:', error);
			alert('Failed to save project');
		} finally {
			setIsSubmitting(false);
		}
	};

	const liveSlug = formData.slug || slugify(formData.title);

	return (
		<div className='rounded-lg border border-gray-200 bg-white p-6 shadow-md dark:border-gray-700 dark:bg-gray-800'>
			<div className='mb-6 flex items-center justify-between'>
				<h2 className='text-2xl font-bold text-gray-900 dark:text-white'>
					{project ? 'Edit Project' : 'Add New Project'}
				</h2>
				<div className='flex items-center gap-3'>
					{project && (
						<Link
							href={`/projects/${liveSlug}`}
							target='_blank'
							className='inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100'
						>
							<ExternalLink className='h-4 w-4' /> View page
						</Link>
					)}
					<button
						onClick={onClose}
						className='text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
					>
						<X className='h-6 w-6' />
					</button>
				</div>
			</div>

			<form onSubmit={handleSubmit}>
				<Tabs defaultValue='basics' className='w-full'>
					<TabsList className='mb-6 grid w-full grid-cols-4'>
						<TabsTrigger value='basics'>Basics</TabsTrigger>
						<TabsTrigger value='media'>Media</TabsTrigger>
						<TabsTrigger value='case-study'>Case Study</TabsTrigger>
						<TabsTrigger value='settings'>Settings</TabsTrigger>
					</TabsList>

					{/* ---------------- BASICS ---------------- */}
					<TabsContent value='basics' className='space-y-6'>
						<div>
							<Label htmlFor='title'>Title *</Label>
							<Input
								id='title'
								name='title'
								value={formData.title}
								onChange={handleInputChange}
								required
								disabled={!!project}
								className='mt-1'
							/>
							{project && (
								<p className='mt-1 text-xs text-gray-500 dark:text-gray-400'>
									Title cannot be changed after creation
								</p>
							)}
						</div>

						<div>
							<Label htmlFor='description'>Short description *</Label>
							<Textarea
								id='description'
								name='description'
								value={formData.description}
								onChange={handleInputChange}
								required
								rows={3}
								className='mt-1'
							/>
							<p className='mt-1 text-xs text-gray-500 dark:text-gray-400'>
								Shown on cards and at the top of the case study.
							</p>
						</div>

						<div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
							<div>
								<Label htmlFor='url'>Project URL *</Label>
								<Input
									id='url'
									name='url'
									type='url'
									value={formData.url}
									onChange={handleInputChange}
									required
									className='mt-1'
								/>
							</div>
							<div>
								<Label htmlFor='githubUrl'>GitHub URL</Label>
								<Input
									id='githubUrl'
									name='githubUrl'
									type='url'
									value={formData.githubUrl}
									onChange={handleInputChange}
									className='mt-1'
								/>
							</div>
						</div>

						<div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
							<div>
								<Label htmlFor='type'>Project type *</Label>
								<Select
									value={formData.type}
									onValueChange={(value) =>
										set('type', value as Project['type'])
									}
								>
									<SelectTrigger className='mt-1'>
										<SelectValue />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value='Backend Projects'>
											Backend Projects
										</SelectItem>
										<SelectItem value='Frontend Projects'>
											Frontend Projects
										</SelectItem>
										<SelectItem value='Full Stack Projects'>
											Full Stack Projects
										</SelectItem>
									</SelectContent>
								</Select>
							</div>
							<div>
								<Label htmlFor='status'>Status *</Label>
								<Select
									value={formData.status}
									onValueChange={(value) =>
										set('status', value as Project['status'])
									}
								>
									<SelectTrigger className='mt-1'>
										<SelectValue />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value='live'>Live</SelectItem>
										<SelectItem value='building'>Building</SelectItem>
										<SelectItem value='completed'>Completed</SelectItem>
									</SelectContent>
								</Select>
							</div>
						</div>

						{/* Tech Stack */}
						<div>
							<Label htmlFor='tech'>Tech stack *</Label>
							<div className='mt-1 flex gap-2'>
								<Input
									id='tech'
									value={techInput}
									onChange={(e) => setTechInput(e.target.value)}
									onKeyDown={(e) => {
										if (e.key === 'Enter') {
											e.preventDefault();
											handleAddTech();
										}
									}}
									placeholder='Add technology and press Enter'
								/>
								<Button type='button' onClick={handleAddTech} variant='outline'>
									Add
								</Button>
							</div>
							<div className='mt-2 flex flex-wrap gap-2'>
								{formData.tech.map((tech) => (
									<span
										key={tech}
										className='inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700 dark:bg-gray-700 dark:text-gray-300'
									>
										{tech}
										<button
											type='button'
											onClick={() =>
												set(
													'tech',
													formData.tech.filter((t) => t !== tech)
												)
											}
											className='text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
										>
											<X className='h-3 w-3' />
										</button>
									</span>
								))}
							</div>
						</div>
					</TabsContent>

					{/* ---------------- MEDIA ---------------- */}
					<TabsContent value='media' className='space-y-6'>
						<div>
							<Label>Images *</Label>
							<p className='mb-2 mt-1 text-xs text-gray-500 dark:text-gray-400'>
								The first image is used as the card thumbnail. Use the arrows to
								reorder.
							</p>
							<div className='flex items-center gap-4'>
								<label className='cursor-pointer'>
									<div className='flex items-center gap-2 rounded-md bg-gray-100 px-4 py-2 text-gray-700 transition-colors hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'>
										<Upload className='h-4 w-4' />
										<span className='text-sm'>
											{uploadingImages ? 'Uploading...' : 'Upload images'}
										</span>
									</div>
									<input
										type='file'
										multiple
										accept='image/*'
										onChange={handleImageUpload}
										disabled={uploadingImages}
										className='hidden'
									/>
								</label>
								<span className='text-sm text-gray-500 dark:text-gray-400'>
									{formData.image.length} image(s)
								</span>
							</div>

							{formData.image.length > 0 && (
								<div className='mt-4 grid grid-cols-2 gap-4 md:grid-cols-3'>
									{formData.image.map((url, index) => (
										<div
											key={url}
											className='group relative aspect-video overflow-hidden rounded-md border border-gray-200 bg-gray-100 dark:border-gray-700 dark:bg-gray-900'
										>
											<Image
												src={url}
												alt={`Project image ${index + 1}`}
												fill
												className='object-cover'
											/>
											{index === 0 && (
												<span className='absolute left-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-xs font-medium text-white'>
													Cover
												</span>
											)}
											<div className='absolute inset-x-0 bottom-0 flex justify-between gap-1 bg-gradient-to-t from-black/70 to-transparent p-2 opacity-0 transition-opacity group-hover:opacity-100'>
												<div className='flex gap-1'>
													<button
														type='button'
														onClick={() => moveImage(index, -1)}
														disabled={index === 0}
														className='rounded bg-white/90 px-2 text-sm font-bold text-gray-800 disabled:opacity-40'
													>
														←
													</button>
													<button
														type='button'
														onClick={() => moveImage(index, 1)}
														disabled={index === formData.image.length - 1}
														className='rounded bg-white/90 px-2 text-sm font-bold text-gray-800 disabled:opacity-40'
													>
														→
													</button>
												</div>
												<button
													type='button'
													onClick={() =>
														set(
															'image',
															formData.image.filter((img) => img !== url)
														)
													}
													className='rounded-full bg-red-500 p-1 text-white'
												>
													<Trash2 className='h-4 w-4' />
												</button>
											</div>
										</div>
									))}
								</div>
							)}
						</div>

						<div className='flex items-center justify-between rounded-lg border border-gray-200 p-4 dark:border-gray-700'>
							<div>
								<Label htmlFor='isVertical'>Vertical layout</Label>
								<p className='text-xs text-gray-500 dark:text-gray-400'>
									Hint for tall/portrait screenshots.
								</p>
							</div>
							<Switch
								id='isVertical'
								checked={formData.isVertical}
								onCheckedChange={(checked) => set('isVertical', checked)}
							/>
						</div>
					</TabsContent>

					{/* ---------------- CASE STUDY ---------------- */}
					<TabsContent value='case-study' className='space-y-6'>
						<div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
							<div>
								<Label htmlFor='slug'>URL slug</Label>
								<Input
									id='slug'
									name='slug'
									value={formData.slug}
									onChange={handleInputChange}
									placeholder={slugify(formData.title) || 'auto-generated'}
									className='mt-1'
								/>
								<p className='mt-1 truncate text-xs text-gray-500 dark:text-gray-400'>
									/projects/{liveSlug || '…'}
								</p>
							</div>
							<div>
								<Label htmlFor='year'>Year</Label>
								<Input
									id='year'
									name='year'
									value={formData.year}
									onChange={handleInputChange}
									placeholder='2025'
									className='mt-1'
								/>
							</div>
							<div>
								<Label htmlFor='role'>Your role</Label>
								<Input
									id='role'
									name='role'
									value={formData.role}
									onChange={handleInputChange}
									placeholder='Full Stack Developer'
									className='mt-1'
								/>
							</div>
						</div>

						<div>
							<Label htmlFor='longDescription'>Overview</Label>
							<Textarea
								id='longDescription'
								name='longDescription'
								value={formData.longDescription}
								onChange={handleInputChange}
								rows={5}
								placeholder='A longer narrative about the project. Separate paragraphs with a blank line.'
								className='mt-1'
							/>
						</div>

						<div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
							<div>
								<Label htmlFor='problem'>The problem</Label>
								<Textarea
									id='problem'
									name='problem'
									value={formData.problem}
									onChange={handleInputChange}
									rows={4}
									className='mt-1'
								/>
							</div>
							<div>
								<Label htmlFor='approach'>The approach</Label>
								<Textarea
									id='approach'
									name='approach'
									value={formData.approach}
									onChange={handleInputChange}
									rows={4}
									className='mt-1'
								/>
							</div>
						</div>

						<StringListEditor
							label='Results'
							placeholder='e.g. Cut page load time by 40%'
							items={formData.results ?? []}
							onChange={(items) => set('results', items)}
						/>

						<StringListEditor
							label='Highlights'
							placeholder='e.g. Published on the App Store & Play Store'
							items={formData.highlights ?? []}
							onChange={(items) => set('highlights', items)}
						/>

						<MetricsEditor
							items={formData.metrics ?? []}
							onChange={(items) => set('metrics', items)}
						/>
					</TabsContent>

					{/* ---------------- SETTINGS ---------------- */}
					<TabsContent value='settings' className='space-y-6'>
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
								className='mt-1 max-w-[160px]'
							/>
							<p className='mt-1 text-xs text-gray-500 dark:text-gray-400'>
								Lower numbers appear first.
							</p>
						</div>

						<div className='flex items-center justify-between rounded-lg border border-gray-200 p-4 dark:border-gray-700'>
							<div>
								<Label htmlFor='isFeatured'>Featured</Label>
								<p className='text-xs text-gray-500 dark:text-gray-400'>
									Show in the homepage featured grid.
								</p>
							</div>
							<Switch
								id='isFeatured'
								checked={formData.isFeatured}
								onCheckedChange={(checked) => set('isFeatured', checked)}
							/>
						</div>

						<div className='flex items-center justify-between rounded-lg border border-gray-200 p-4 dark:border-gray-700'>
							<div>
								<Label htmlFor='wantToShow'>Show on site</Label>
								<p className='text-xs text-gray-500 dark:text-gray-400'>
									Make this project publicly visible.
								</p>
							</div>
							<Switch
								id='wantToShow'
								checked={formData.wantToShow}
								onCheckedChange={(checked) => set('wantToShow', checked)}
							/>
						</div>
					</TabsContent>
				</Tabs>

				{/* Submit */}
				<div className='mt-8 flex justify-end gap-4 border-t border-gray-200 pt-4 dark:border-gray-700'>
					<Button type='button' variant='outline' onClick={onClose}>
						Cancel
					</Button>
					<Button
						type='submit'
						disabled={
							isSubmitting || uploadingImages || formData.image.length === 0
						}
						className='bg-gray-900 text-white hover:bg-black dark:bg-gray-100 dark:text-black dark:hover:bg-white'
					>
						{isSubmitting
							? 'Saving...'
							: project
							? 'Update Project'
							: 'Create Project'}
					</Button>
				</div>
			</form>
		</div>
	);
}

// ---------------------------------------------------------------------------
// Reusable editors
// ---------------------------------------------------------------------------
function StringListEditor({
	label,
	placeholder,
	items,
	onChange,
}: {
	label: string;
	placeholder?: string;
	items: string[];
	onChange: (items: string[]) => void;
}) {
	const update = (i: number, value: string) => {
		const next = [...items];
		next[i] = value;
		onChange(next);
	};

	return (
		<div>
			<div className='mb-2 flex items-center justify-between'>
				<Label>{label}</Label>
				<Button
					type='button'
					variant='outline'
					size='sm'
					onClick={() => onChange([...items, ''])}
				>
					<Plus className='mr-1 h-3 w-3' /> Add
				</Button>
			</div>
			{items.length === 0 ? (
				<p className='text-xs text-gray-500 dark:text-gray-400'>
					No {label.toLowerCase()} yet.
				</p>
			) : (
				<div className='space-y-2'>
					{items.map((item, i) => (
						<div key={i} className='flex gap-2'>
							<Input
								value={item}
								placeholder={placeholder}
								onChange={(e) => update(i, e.target.value)}
							/>
							<button
								type='button'
								onClick={() => onChange(items.filter((_, idx) => idx !== i))}
								className='shrink-0 rounded-md border border-gray-200 px-2 text-red-500 hover:bg-red-50 dark:border-gray-700 dark:hover:bg-red-950'
							>
								<Trash2 className='h-4 w-4' />
							</button>
						</div>
					))}
				</div>
			)}
		</div>
	);
}

function MetricsEditor({
	items,
	onChange,
}: {
	items: { value: string; label: string }[];
	onChange: (items: { value: string; label: string }[]) => void;
}) {
	const update = (i: number, key: 'value' | 'label', value: string) => {
		const next = [...items];
		next[i] = { ...next[i], [key]: value };
		onChange(next);
	};

	return (
		<div>
			<div className='mb-2 flex items-center justify-between'>
				<Label>Headline metrics</Label>
				<Button
					type='button'
					variant='outline'
					size='sm'
					onClick={() => onChange([...items, { value: '', label: '' }])}
				>
					<Plus className='mr-1 h-3 w-3' /> Add
				</Button>
			</div>
			{items.length === 0 ? (
				<p className='text-xs text-gray-500 dark:text-gray-400'>
					Add big stat cards like “40%” / “faster loads”.
				</p>
			) : (
				<div className='space-y-2'>
					{items.map((m, i) => (
						<div key={i} className='flex gap-2'>
							<Input
								value={m.value}
								placeholder='Value (e.g. 40%)'
								onChange={(e) => update(i, 'value', e.target.value)}
								className='max-w-[160px]'
							/>
							<Input
								value={m.label}
								placeholder='Label (e.g. faster loads)'
								onChange={(e) => update(i, 'label', e.target.value)}
							/>
							<button
								type='button'
								onClick={() => onChange(items.filter((_, idx) => idx !== i))}
								className='shrink-0 rounded-md border border-gray-200 px-2 text-red-500 hover:bg-red-50 dark:border-gray-700 dark:hover:bg-red-950'
							>
								<Trash2 className='h-4 w-4' />
							</button>
						</div>
					))}
				</div>
			)}
		</div>
	);
}
