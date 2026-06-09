import { NextRequest, NextResponse } from 'next/server';
import { redisService } from '@/app/services/redis';
import { validateSession } from '@/app/services/auth';

// GET all experiences including hidden ones (requires authentication)
export async function GET(request: NextRequest) {
	try {
		const isValid = await validateSession(request);
		if (!isValid) {
			return NextResponse.json(
				{ error: 'Unauthorized - Invalid or expired session' },
				{ status: 401 }
			);
		}

		const all = await redisService.getAllExperiences();
		const sorted = [...all].sort((a, b) => a.priority - b.priority);
		return NextResponse.json({ experiences: sorted }, { status: 200 });
	} catch (error) {
		console.error('Error fetching experiences (admin):', error);
		return NextResponse.json(
			{ error: 'Failed to fetch experiences' },
			{ status: 500 }
		);
	}
}
