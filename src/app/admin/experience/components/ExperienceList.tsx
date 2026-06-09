'use client';

import { experienceName, type Experience } from '@/app/data/experiences';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Pencil, Trash2, RefreshCw } from 'lucide-react';
import Image from 'next/image';

interface ExperienceListProps {
	experiences: Experience[];
	onEdit: (experience: Experience) => void;
	onDelete: (id: string) => void;
	onRefresh: () => void;
}

export default function ExperienceList({
	experiences,
	onEdit,
	onDelete,
	onRefresh,
}: ExperienceListProps) {
	const sorted = [...experiences].sort((a, b) => a.priority - b.priority);

	return (
		<div className='rounded-lg border border-gray-200 bg-white shadow-md dark:border-gray-700 dark:bg-gray-800'>
			<div className='flex items-center justify-between border-b border-gray-200 p-6 dark:border-gray-700'>
				<h2 className='text-xl font-semibold text-gray-900 dark:text-white'>
					All Experience ({experiences.length})
				</h2>
				<Button
					onClick={onRefresh}
					variant='outline'
					size='sm'
					className='border-gray-300 dark:border-gray-700'
				>
					<RefreshCw className='mr-2 h-4 w-4' />
					Refresh
				</Button>
			</div>

			<div className='overflow-x-auto'>
				<table className='min-w-full divide-y divide-gray-200 dark:divide-gray-700'>
					<thead className='bg-gray-50 dark:bg-gray-700'>
						<tr>
							{['Logo', 'Role', 'Timeline', 'Type', 'Priority', 'Current', 'Visible', 'Actions'].map(
								(h) => (
									<th
										key={h}
										className={`px-6 py-3 text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300 ${
											h === 'Actions' ? 'text-right' : 'text-left'
										}`}
									>
										{h}
									</th>
								)
							)}
						</tr>
					</thead>
					<tbody className='divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-800'>
						{sorted.length === 0 ? (
							<tr>
								<td
									colSpan={8}
									className='px-6 py-8 text-center text-sm text-gray-500 dark:text-gray-400'
								>
									No experience entries yet. Add your first role to get started.
								</td>
							</tr>
						) : (
							sorted.map((exp) => (
								<tr
									key={exp.id}
									className='transition-colors hover:bg-gray-50 dark:hover:bg-gray-700'
								>
									<td className='px-6 py-4'>
										<div className='relative h-10 w-10 overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-900'>
											{exp.logo ? (
												<Image
													src={exp.logo}
													alt={exp.company}
													fill
													className='object-cover'
												/>
											) : (
												<div className='grid h-full w-full place-items-center text-[10px] text-gray-400'>
													—
												</div>
											)}
										</div>
									</td>
									<td className='px-6 py-4'>
										<div className='text-sm font-medium text-gray-900 dark:text-white'>
											{experienceName(exp)}
										</div>
										<div className='text-xs text-gray-500 dark:text-gray-400'>
											{exp.location}
										</div>
									</td>
									<td className='whitespace-nowrap px-6 py-4 text-sm text-gray-700 dark:text-gray-300'>
										{exp.timeline}
									</td>
									<td className='whitespace-nowrap px-6 py-4'>
										<Badge
											variant='outline'
											className='border-gray-300 text-xs dark:border-gray-600'
										>
											{exp.type}
										</Badge>
									</td>
									<td className='whitespace-nowrap px-6 py-4 text-sm text-gray-900 dark:text-white'>
										{exp.priority}
									</td>
									<td className='whitespace-nowrap px-6 py-4'>
										<Badge
											className={`text-xs ${
												exp.current
													? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
													: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
											}`}
										>
											{exp.current ? 'Yes' : 'No'}
										</Badge>
									</td>
									<td className='whitespace-nowrap px-6 py-4'>
										<Badge
											className={`text-xs ${
												exp.wantToShow
													? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
													: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
											}`}
										>
											{exp.wantToShow ? 'Yes' : 'No'}
										</Badge>
									</td>
									<td className='whitespace-nowrap px-6 py-4 text-right text-sm font-medium'>
										<div className='flex justify-end gap-2'>
											<button
												onClick={() => onEdit(exp)}
												className='text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100'
											>
												<Pencil className='h-4 w-4' />
											</button>
											<button
												onClick={() => onDelete(exp.id)}
												className='text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-100'
											>
												<Trash2 className='h-4 w-4' />
											</button>
										</div>
									</td>
								</tr>
							))
						)}
					</tbody>
				</table>
			</div>
		</div>
	);
}
