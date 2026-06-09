'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { account } from '@/app/services/appwrite';
import { AppwriteException } from 'appwrite';
import { Button } from '@/app/components/ui/button';
import { BarChart3, FolderKanban, Briefcase } from 'lucide-react';
import AnalyticsDashboard from './components/AnalyticsDashboard';

export default function AnalyticsPage() {
	const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
	const [email, setEmail] = useState<string>('');
	const [password, setPassword] = useState<string>('');
	const [loginError, setLoginError] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState<boolean>(true);

	// Check existing session on mount
	useEffect(() => {
		const checkSession = async () => {
			setIsLoading(true);
			try {
				await account.get();
				setIsLoggedIn(true);
			} catch {
				setIsLoggedIn(false);
			} finally {
				setIsLoading(false);
			}
		};
		checkSession();
	}, []);

	const handleLogin = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsLoading(true);
		setLoginError(null);
		try {
			try {
				await account.getSession('current');
				await account.deleteSession('current');
			} catch {
				// No session existed
			}
			await account.createEmailPasswordSession(email, password);
			setIsLoggedIn(true);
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
			await account.deleteSession('current');
			setIsLoggedIn(false);
			setEmail('');
			setPassword('');
		} catch (error) {
			console.error('Logout failed:', error);
		} finally {
			setIsLoading(false);
		}
	};

	if (isLoading && !isLoggedIn) {
		return (
			<div className='grid min-h-screen place-items-center bg-background'>
				<div className='h-8 w-8 animate-spin rounded-full border-2 border-brand border-t-transparent' />
			</div>
		);
	}

	if (!isLoggedIn) {
		return (
			<div className='flex min-h-screen flex-col items-center justify-center bg-background p-8'>
				<div className='w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-xl'>
					<div className='mb-6 flex flex-col items-center gap-2 text-center'>
						<div className='grid h-12 w-12 place-items-center rounded-xl bg-brand/10 text-brand'>
							<BarChart3 className='h-6 w-6' />
						</div>
						<h1 className='text-2xl font-bold'>Analytics Login</h1>
					</div>
					<form onSubmit={handleLogin} className='space-y-4'>
						<div>
							<label htmlFor='email' className='mb-1 block text-sm font-medium'>
								Email
							</label>
							<input
								type='email'
								id='email'
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								required
								className='w-full rounded-md border border-border bg-background px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand'
								placeholder='admin@example.com'
							/>
						</div>
						<div>
							<label
								htmlFor='password'
								className='mb-1 block text-sm font-medium'
							>
								Password
							</label>
							<input
								type='password'
								id='password'
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								required
								className='w-full rounded-md border border-border bg-background px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand'
								placeholder='Password'
							/>
						</div>
						{loginError && (
							<p className='text-center text-sm text-destructive'>{loginError}</p>
						)}
						<Button
							type='submit'
							disabled={isLoading}
							className='w-full bg-brand text-brand-foreground hover:bg-brand/90'
						>
							{isLoading ? 'Logging in...' : 'Login'}
						</Button>
					</form>
				</div>
			</div>
		);
	}

	return (
		<div className='min-h-screen bg-background p-6 sm:p-8'>
			<div className='mx-auto max-w-7xl'>
				<div className='mb-8 flex flex-wrap items-center justify-between gap-4'>
					<div>
						<p className='mb-1 text-sm font-semibold uppercase tracking-[0.2em] text-brand'>
							Control Panel
						</p>
						<h1 className='font-display text-3xl font-bold'>
							Analytics Dashboard
						</h1>
					</div>
					<div className='flex gap-3'>
						<Link href='/admin/projects'>
							<Button variant='outline' className='border-border'>
								<FolderKanban className='mr-2 h-4 w-4' />
								Projects
							</Button>
						</Link>
						<Link href='/admin/experience'>
							<Button variant='outline' className='border-border'>
								<Briefcase className='mr-2 h-4 w-4' />
								Experience
							</Button>
						</Link>
						<Button
							onClick={handleLogout}
							variant='outline'
							className='border-border'
						>
							Logout
						</Button>
					</div>
				</div>

				<AnalyticsDashboard />
			</div>
		</div>
	);
}
