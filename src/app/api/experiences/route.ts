import { NextRequest, NextResponse } from 'next/server';
import { redisService } from '@/app/services/redis';
import { validateSession } from '@/app/services/auth';

// GET experiences visible to users (wantToShow !== false), sorted by priority
export async function GET() {
	try {
		const all = await redisService.getAllExperiences();
		const visible = all
			.filter((e) => e.wantToShow !== false)
			.sort((a, b) => a.priority - b.priority);
		return NextResponse.json({ experiences: visible }, { status: 200 });
	} catch (error) {
		console.error('Error fetching experiences:', error);
		return NextResponse.json(
			{ error: 'Failed to fetch experiences' },
			{ status: 500 }
		);
	}
}

// POST create new experience (requires authentication)
export async function POST(request: NextRequest) {
	try {
		const isValid = await validateSession(request);
		if (!isValid) {
			return NextResponse.json(
				{ error: 'Unauthorized - Invalid or expired session' },
				{ status: 401 }
			);
		}

		const experience = await request.json();
		await redisService.createExperience(experience);

		return NextResponse.json(
			{ message: 'Experience created successfully', experience },
			{ status: 201 }
		);
	} catch (error) {
		console.error('Error creating experience:', error);
		return NextResponse.json(
			{
				error:
					error instanceof Error ? error.message : 'Failed to create experience',
			},
			{ status: 500 }
		);
	}
}
