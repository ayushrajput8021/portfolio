'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { account } from '@/app/services/appwrite';
import { AppwriteException } from 'appwrite';
import { type Experience } from '@/app/data/experiences';
import ExperienceList from './components/ExperienceList';
import ExperienceForm from './components/ExperienceForm';
import { Button } from '@/app/components/ui/button';
import { Plus, BarChart3, FolderKanban } from 'lucide-react';

export default function ExperienceManagementPage() {
	const [isLoggedIn, setIsLoggedIn] = useState(false);
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [loginError, setLoginError] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState(true);
	const [experiences, setExperiences] = useState<Experience[]>([]);
	const [showForm, setShowForm] = useState(false);
	const [editing, setEditing] = useState<Experience | null>(null);
	const [sessionToken, setSessionToken] = useState('');

	const fetchExperiences = useCallback(
		async (token?: string) => {
			try {
				const tokenToUse = token || sessionToken;
				const headers: Record<string, string> = {};
				if (tokenToUse) headers['Authorization'] = `Bearer ${tokenToUse}`;

				const res = await fetch('/api/experiences/admin', { headers });
				if (!res.ok) {
					if (res.status === 401) setIsLoggedIn(false);
					return;
				}
				const data = await res.json();
				setExperiences(data.experiences || []);
			} catch (error) {
				console.error('Error fetching experiences:', error);
			}
		},
		[sessionToken]
	);

	useEffect(() => {
		const checkSession = async () => {
			setIsLoading(true);
			try {
				await account.get();
				setIsLoggedIn(true);
				const currentSession = await account.getSession('current');
				setSessionToken(currentSession.$id);
				fetchExperiences(currentSession.$id);
			} catch {
				setIsLoggedIn(false);
			} finally {
				setIsLoading(false);
			}
		};
		checkSession();
	}, [fetchExperiences]);

	const handleLogin = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsLoading(true);
		setLoginError(null);
		try {
			try {
				await account.getSession('current');
				await account.deleteSession('current');
			} catch {
				/* no session */
			}
			await account.createEmailPasswordSession(email, password);
			const currentSession = await account.getSession('current');
			const sessionId = currentSession.$id;

			try {
				await fetch('/api/auth/store-session', {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ sessionId, email }),
				});
			} catch (storageError) {
				console.error('Error storing session:', storageError);
			}

			setSessionToken(sessionId);
			setIsLoggedIn(true);
			fetchExperiences(sessionId);
		} catch (error) {
			setIsLoggedIn(false);
			setLoginError(
				error instanceof AppwriteException
					? error.message
					: 'An unknown error occurred during login.'
			);
		} finally {
			setIsLoading(false);
		}
	};

	const handleLogout = async () => {
		setIsLoading(true);
		try {
			const tokenToDelete = sessionToken;
			await account.deleteSession('current');
			if (tokenToDelete) {
				try {
					await fetch('/api/auth/remove-session', {
						method: 'POST',
						headers: { 'Content-Type': 'application/json' },
						body: JSON.stringify({ sessionId: tokenToDelete }),
					});
				} catch (error) {
					console.error('Error removing session:', error);
				}
			}
			setIsLoggedIn(false);
			setExperiences([]);
			setEmail('');
			setPassword('');
			setSessionToken('');
		} catch (error) {
			console.error('Logout failed:', error);
		} finally {
			setIsLoading(false);
		}
	};

	const handleDelete = async (id: string) => {
		if (!confirm('Are you sure you want to delete this experience?')) return;
		try {
			const res = await fetch(`/api/experiences/${encodeURIComponent(id)}`, {
				method: 'DELETE',
				headers: { Authorization: `Bearer ${sessionToken}` },
			});
			if (res.ok) {
				fetchExperiences();
			} else {
				const data = await res.json();
				alert(`Error: ${data.error}`);
			}
		} catch (error) {
			console.error('Error deleting experience:', error);
			alert('Failed to delete experience');
		}
	};

	const handleFormSuccess = () => {
		setShowForm(false);
		setEditing(null);
		fetchExperiences();
	};

	if (!isLoggedIn) {
		return (
			<div className='flex min-h-screen flex-col items-center justify-center bg-gray-100 p-8 dark:bg-gray-900'>
				<div className='w-full max-w-md rounded-lg border border-gray-200 bg-white p-8 shadow-lg dark:border-gray-700 dark:bg-gray-800'>
					<h1 className='mb-6 text-center text-2xl font-bold text-gray-900 dark:text-white'>
						Experience Management Login
					</h1>
					<form onSubmit={handleLogin}>
						<div className='mb-4'>
							<label
								htmlFor='email'
								className='mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300'
							>
								Email
							</label>
							<input
								type='email'
								id='email'
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								required
								className='w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white'
								placeholder='admin@example.com'
							/>
						</div>
						<div className='mb-6'>
							<label
								htmlFor='password'
								className='mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300'
							>
								Password
							</label>
							<input
								type='password'
								id='password'
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								required
								className='w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white'
								placeholder='Password'
							/>
						</div>
						{loginError && (
							<p className='mb-4 text-center text-sm text-red-600 dark:text-red-400'>
								{loginError}
							</p>
						)}
						<Button
							type='submit'
							disabled={isLoading}
							className='w-full bg-gray-900 text-white hover:bg-black dark:bg-gray-100 dark:text-black dark:hover:bg-white'
						>
							{isLoading ? 'Logging in...' : 'Login'}
						</Button>
					</form>
				</div>
			</div>
		);
	}

	return (
		<div className='min-h-screen bg-gray-100 p-8 dark:bg-gray-900'>
			<div className='mx-auto max-w-7xl'>
				<div className='mb-8 flex flex-wrap items-center justify-between gap-4'>
					<h1 className='text-3xl font-bold text-gray-900 dark:text-white'>
						Experience Management
					</h1>
					<div className='flex flex-wrap gap-3'>
						<Link href='/admin/projects'>
							<Button variant='outline' className='border-gray-300 dark:border-gray-700'>
								<FolderKanban className='mr-2 h-4 w-4' />
								Projects
							</Button>
						</Link>
						<Link href='/admin/analytics'>
							<Button variant='outline' className='border-gray-300 dark:border-gray-700'>
								<BarChart3 className='mr-2 h-4 w-4' />
								Analytics
							</Button>
						</Link>
						<Button
							onClick={() => {
								setEditing(null);
								setShowForm(true);
							}}
							className='bg-gray-900 text-white hover:bg-black dark:bg-gray-100 dark:text-black dark:hover:bg-white'
						>
							<Plus className='mr-2 h-4 w-4' />
							Add Experience
						</Button>
						<Button
							onClick={handleLogout}
							variant='outline'
							className='border-gray-300 dark:border-gray-700'
						>
							Logout
						</Button>
					</div>
				</div>

				{showForm ? (
					<ExperienceForm
						experience={editing}
						onClose={() => {
							setShowForm(false);
							setEditing(null);
						}}
						onSuccess={handleFormSuccess}
						sessionToken={sessionToken}
					/>
				) : (
					<ExperienceList
						experiences={experiences}
						onEdit={(exp) => {
							setEditing(exp);
							setShowForm(true);
						}}
						onDelete={handleDelete}
						onRefresh={fetchExperiences}
					/>
				)}
			</div>
		</div>
	);
}
