import { NextRequest, NextResponse } from 'next/server';
import { redisService } from '@/app/services/redis';
import { validateSession } from '@/app/services/auth';

// GET single experience
export async function GET(
	request: NextRequest,
	{ params }: { params: { id: string } }
) {
	try {
		const experience = await redisService.getExperience(params.id);
		if (!experience) {
			return NextResponse.json(
				{ error: 'Experience not found' },
				{ status: 404 }
			);
		}
		return NextResponse.json({ experience }, { status: 200 });
	} catch (error) {
		console.error('Error fetching experience:', error);
		return NextResponse.json(
			{ error: 'Failed to fetch experience' },
			{ status: 500 }
		);
	}
}

// PUT update experience (requires authentication)
export async function PUT(
	request: NextRequest,
	{ params }: { params: { id: string } }
) {
	try {
		const isValid = await validateSession(request);
		if (!isValid) {
			return NextResponse.json(
				{ error: 'Unauthorized - Invalid or expired session' },
				{ status: 401 }
			);
		}

		const updated = await request.json();
		await redisService.updateExperience(params.id, updated);

		return NextResponse.json(
			{ message: 'Experience updated successfully', experience: updated },
			{ status: 200 }
		);
	} catch (error) {
		console.error('Error updating experience:', error);
		return NextResponse.json(
			{
				error:
					error instanceof Error ? error.message : 'Failed to update experience',
			},
			{ status: 500 }
		);
	}
}

// DELETE experience (requires authentication)
export async function DELETE(
	request: NextRequest,
	{ params }: { params: { id: string } }
) {
	try {
		const isValid = await validateSession(request);
		if (!isValid) {
			return NextResponse.json(
				{ error: 'Unauthorized - Invalid or expired session' },
				{ status: 401 }
			);
		}

		await redisService.deleteExperience(params.id);
		return NextResponse.json(
			{ message: 'Experience deleted successfully' },
			{ status: 200 }
		);
	} catch (error) {
		console.error('Error deleting experience:', error);
		return NextResponse.json(
			{
				error:
					error instanceof Error ? error.message : 'Failed to delete experience',
			},
			{ status: 500 }
		);
	}
}
