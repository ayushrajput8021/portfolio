'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
	Chart as ChartJS,
	CategoryScale,
	LinearScale,
	BarElement,
	PointElement,
	LineElement,
	ArcElement,
	Tooltip,
	Legend,
	Filler,
	type ChartOptions,
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import {
	Activity,
	Clock,
	MousePointerClick,
	Eye,
	TrendingDown,
	ArrowDownWideNarrow,
	Users,
	RefreshCw,
	BarChart3,
	AlertCircle,
} from 'lucide-react';
import {
	fetchAnalytics,
	computeMetrics,
	formatDuration,
	type ComputedMetrics,
	type DateRange,
} from '../lib/analyticsData';

ChartJS.register(
	CategoryScale,
	LinearScale,
	BarElement,
	PointElement,
	LineElement,
	ArcElement,
	Tooltip,
	Legend,
	Filler
);

const BRAND = 'hsl(188, 95%, 48%)';
const BRAND_2 = 'hsl(217, 91%, 58%)';
const PALETTE = [
	'hsl(188, 95%, 48%)',
	'hsl(217, 91%, 58%)',
	'hsl(262, 83%, 62%)',
	'hsl(330, 81%, 60%)',
	'hsl(43, 96%, 56%)',
	'hsl(160, 84%, 45%)',
	'hsl(20, 90%, 58%)',
	'hsl(280, 70%, 60%)',
];

const RANGES: { value: DateRange; label: string }[] = [
	{ value: '7d', label: '7 days' },
	{ value: '30d', label: '30 days' },
	{ value: '90d', label: '90 days' },
	{ value: 'all', label: 'All time' },
];

const GRID = 'hsla(0, 0%, 50%, 0.12)';
const TICK = 'hsl(0, 0%, 55%)';

const baseScales = {
	x: { grid: { color: GRID }, ticks: { color: TICK } },
	y: { grid: { color: GRID }, ticks: { color: TICK }, beginAtZero: true },
};

export default function AnalyticsDashboard() {
	const [range, setRange] = useState<DateRange>('30d');
	const [metrics, setMetrics] = useState<ComputedMetrics | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	const load = useCallback(async (r: DateRange) => {
		setLoading(true);
		setError(null);
		try {
			const raw = await fetchAnalytics(r);
			setMetrics(computeMetrics(raw));
		} catch (err) {
			console.error('Failed to load analytics:', err);
			setError(
				'Could not load analytics. Make sure your admin account has read access to the analytics collections in Appwrite.'
			);
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		load(range);
	}, [range, load]);

	return (
		<div className='space-y-8'>
			{/* Controls */}
			<div className='flex flex-wrap items-center justify-between gap-4'>
				<div className='inline-flex rounded-lg border border-border bg-card/60 p-1'>
					{RANGES.map((r) => (
						<button
							key={r.value}
							onClick={() => setRange(r.value)}
							className={`rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${
								range === r.value
									? 'bg-brand text-brand-foreground shadow'
									: 'text-muted-foreground hover:text-foreground'
							}`}
						>
							{r.label}
						</button>
					))}
				</div>
				<button
					onClick={() => load(range)}
					disabled={loading}
					className='inline-flex items-center gap-2 rounded-lg border border-border bg-card/60 px-4 py-2 text-sm font-medium transition-colors hover:border-brand/60 hover:text-brand disabled:opacity-50'
				>
					<RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
					Refresh
				</button>
			</div>

			{error && (
				<div className='flex items-start gap-3 rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive'>
					<AlertCircle className='mt-0.5 h-5 w-5 shrink-0' />
					<p>{error}</p>
				</div>
			)}

			{loading && !metrics ? (
				<DashboardSkeleton />
			) : metrics ? (
				<DashboardBody metrics={metrics} />
			) : null}
		</div>
	);
}

function DashboardBody({ metrics }: { metrics: ComputedMetrics }) {
	const kpis = useMemo(
		() => [
			{
				label: 'Sessions',
				value: metrics.totalSessions.toLocaleString(),
				icon: Activity,
			},
			{
				label: 'Unique Visitors',
				value: metrics.uniqueVisitors.toLocaleString(),
				icon: Users,
			},
			{
				label: 'Avg. Duration',
				value: formatDuration(metrics.avgDuration),
				icon: Clock,
			},
			{
				label: 'Bounce Rate',
				value: `${metrics.bounceRate}%`,
				icon: TrendingDown,
			},
			{
				label: 'Avg. Scroll Depth',
				value: `${metrics.avgScrollDepth}%`,
				icon: ArrowDownWideNarrow,
			},
			{
				label: 'Section Views',
				value: metrics.totalSectionViews.toLocaleString(),
				icon: Eye,
			},
			{
				label: 'Link Clicks',
				value: metrics.totalClicks.toLocaleString(),
				icon: MousePointerClick,
			},
		],
		[metrics]
	);

	const noData =
		metrics.totalSessions === 0 &&
		metrics.totalSectionViews === 0 &&
		metrics.totalClicks === 0;

	if (noData) {
		return (
			<div className='flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border py-20 text-center'>
				<BarChart3 className='h-10 w-10 text-muted-foreground' />
				<p className='text-lg font-semibold'>No analytics yet for this range</p>
				<p className='max-w-md text-sm text-muted-foreground'>
					Once visitors browse your portfolio, sessions, section engagement and
					project clicks will show up here.
				</p>
			</div>
		);
	}

	// --- chart datasets ---
	const sessionsLine = {
		labels: metrics.sessionsByDay.map((d) => d.date.slice(5)),
		datasets: [
			{
				label: 'Sessions',
				data: metrics.sessionsByDay.map((d) => d.count),
				borderColor: BRAND,
				backgroundColor: 'hsla(188, 95%, 48%, 0.15)',
				fill: true,
				tension: 0.35,
				pointRadius: 3,
				pointBackgroundColor: BRAND,
			},
		],
	};

	const engagedSections = metrics.sections.filter((s) => s.views > 0);
	const sectionBar = {
		labels: engagedSections.map((s) => s.label),
		datasets: [
			{
				label: 'Avg. time (s)',
				data: engagedSections.map((s) => s.avgTime),
				backgroundColor: BRAND,
				borderRadius: 6,
			},
		],
	};

	const scrollBar = {
		labels: metrics.scrollBuckets.map((b) => b.label),
		datasets: [
			{
				label: 'Sessions',
				data: metrics.scrollBuckets.map((b) => b.count),
				backgroundColor: BRAND_2,
				borderRadius: 6,
			},
		],
	};

	const clickEntries = Object.entries(metrics.clicksByType).filter(
		([, v]) => v > 0
	);
	const clickDoughnut = {
		labels: clickEntries.map(([k]) => k[0].toUpperCase() + k.slice(1)),
		datasets: [
			{
				data: clickEntries.map(([, v]) => v),
				backgroundColor: PALETTE,
				borderWidth: 0,
			},
		],
	};

	const barOptions: ChartOptions<'bar'> = {
		responsive: true,
		maintainAspectRatio: false,
		plugins: { legend: { display: false } },
		scales: baseScales,
	};
	const lineOptions: ChartOptions<'line'> = {
		responsive: true,
		maintainAspectRatio: false,
		plugins: { legend: { display: false } },
		scales: baseScales,
	};
	const doughnutOptions: ChartOptions<'doughnut'> = {
		responsive: true,
		maintainAspectRatio: false,
		cutout: '62%',
		plugins: { legend: { position: 'bottom', labels: { color: TICK } } },
	};

	return (
		<div className='space-y-8'>
			{/* KPI grid */}
			<div className='grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7'>
				{kpis.map(({ label, value, icon: Icon }) => (
					<div
						key={label}
						className='relative overflow-hidden rounded-2xl border border-border bg-card/60 p-5'
					>
						<div className='absolute -right-4 -top-4 h-16 w-16 rounded-full bg-gradient-to-br from-brand/20 to-brand-secondary/10 blur-xl' />
						<div className='mb-3 grid h-9 w-9 place-items-center rounded-lg bg-brand/10 text-brand'>
							<Icon className='h-4 w-4' />
						</div>
						<p className='text-2xl font-bold tracking-tight'>{value}</p>
						<p className='mt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground'>
							{label}
						</p>
					</div>
				))}
			</div>

			{/* Charts row 1 */}
			<div className='grid gap-6 lg:grid-cols-3'>
				<ChartCard
					title='Sessions over time'
					subtitle='Daily session count'
					className='lg:col-span-2'
				>
					<div className='h-72'>
						<Line data={sessionsLine} options={lineOptions} />
					</div>
				</ChartCard>
				<ChartCard title='Project clicks' subtitle='By link type'>
					<div className='h-72'>
						{clickEntries.length ? (
							<Doughnut data={clickDoughnut} options={doughnutOptions} />
						) : (
							<EmptyChart />
						)}
					</div>
				</ChartCard>
			</div>

			{/* Charts row 2 */}
			<div className='grid gap-6 lg:grid-cols-2'>
				<ChartCard
					title='Section engagement'
					subtitle='Average time spent per section'
				>
					<div className='h-72'>
						{engagedSections.length ? (
							<Bar data={sectionBar} options={barOptions} />
						) : (
							<EmptyChart />
						)}
					</div>
				</ChartCard>
				<ChartCard
					title='Scroll-depth funnel'
					subtitle='How far visitors scroll'
				>
					<div className='h-72'>
						<Bar data={scrollBar} options={barOptions} />
					</div>
				</ChartCard>
			</div>

			{/* Section detail table */}
			<ChartCard title='Section breakdown' subtitle='Views and time on each section'>
				<div className='overflow-x-auto'>
					<table className='w-full text-sm'>
						<thead>
							<tr className='border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground'>
								<th className='py-3 pr-4 font-medium'>Section</th>
								<th className='py-3 pr-4 font-medium'>Views</th>
								<th className='py-3 pr-4 font-medium'>Avg. time</th>
								<th className='py-3 pr-4 font-medium'>Total time</th>
							</tr>
						</thead>
						<tbody>
							{metrics.sections.map((s) => (
								<tr
									key={s.sectionId}
									className='border-b border-border/50 last:border-0'
								>
									<td className='py-3 pr-4 font-medium'>{s.label}</td>
									<td className='py-3 pr-4 text-muted-foreground'>{s.views}</td>
									<td className='py-3 pr-4 text-muted-foreground'>
										{formatDuration(s.avgTime)}
									</td>
									<td className='py-3 pr-4 text-muted-foreground'>
										{formatDuration(s.totalTime)}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</ChartCard>

			{/* Top projects */}
			<ChartCard title='Top projects' subtitle='Most-clicked project links'>
				{metrics.topProjects.length ? (
					<div className='space-y-3'>
						{metrics.topProjects.map((p, i) => {
							const max = metrics.topProjects[0]?.total || 1;
							return (
								<div key={p.projectId} className='flex items-center gap-4'>
									<span className='w-5 text-sm font-semibold text-muted-foreground'>
										{i + 1}
									</span>
									<div className='min-w-0 flex-1'>
										<div className='mb-1 flex items-center justify-between gap-2'>
											<span className='truncate font-medium'>{p.projectId}</span>
											<span className='shrink-0 text-sm text-muted-foreground'>
												{p.total} clicks
											</span>
										</div>
										<div className='h-2 overflow-hidden rounded-full bg-muted'>
											<div
												className='h-full rounded-full bg-gradient-to-r from-brand to-brand-secondary'
												style={{ width: `${(p.total / max) * 100}%` }}
											/>
										</div>
									</div>
								</div>
							);
						})}
					</div>
				) : (
					<EmptyChart />
				)}
			</ChartCard>
		</div>
	);
}

function ChartCard({
	title,
	subtitle,
	children,
	className = '',
}: {
	title: string;
	subtitle?: string;
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<div
			className={`rounded-2xl border border-border bg-card/60 p-6 ${className}`}
		>
			<div className='mb-5'>
				<h3 className='font-display text-lg font-bold'>{title}</h3>
				{subtitle && (
					<p className='text-sm text-muted-foreground'>{subtitle}</p>
				)}
			</div>
			{children}
		</div>
	);
}

function EmptyChart() {
	return (
		<div className='flex h-full items-center justify-center text-sm text-muted-foreground'>
			No data for this range
		</div>
	);
}

function DashboardSkeleton() {
	return (
		<div className='space-y-8'>
			<div className='grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7'>
				{Array.from({ length: 7 }).map((_, i) => (
					<div
						key={i}
						className='h-28 animate-pulse rounded-2xl border border-border bg-card/40'
					/>
				))}
			</div>
			<div className='grid gap-6 lg:grid-cols-3'>
				<div className='h-80 animate-pulse rounded-2xl border border-border bg-card/40 lg:col-span-2' />
				<div className='h-80 animate-pulse rounded-2xl border border-border bg-card/40' />
			</div>
		</div>
	);
}
