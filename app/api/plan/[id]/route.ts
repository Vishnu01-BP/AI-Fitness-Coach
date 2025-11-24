import { NextResponse } from 'next/server';
import { getPlan } from '@/lib/plan-storage';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const plan = await getPlan(params.id);

    if (!plan) {
      return NextResponse.json(
        { error: 'Plan not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(plan);
  } catch (error) {
    console.error('Error fetching plan:', error);
    return NextResponse.json(
      { error: 'Failed to fetch plan' },
      { status: 500 }
    );
  }
}

