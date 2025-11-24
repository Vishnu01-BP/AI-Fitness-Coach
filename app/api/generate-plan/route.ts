import { NextResponse } from 'next/server';
import { generateWorkoutPlan, generateDietPlan, generateAITips } from '@/lib/gemini-service';
import { UserData } from '@/types';

export async function POST(request: Request) {
  try {
    const userData: UserData = await request.json();

    // Generate all plans in parallel
    const [workoutPlan, dietPlan, tips] = await Promise.all([
      generateWorkoutPlan(userData),
      generateDietPlan(userData),
      generateAITips(userData),
    ]);

    return NextResponse.json({
      userData,
      workoutPlan,
      dietPlan,
      tips,
    });
  } catch (error) {
    console.error('Error generating plan:', error);
    return NextResponse.json(
      { error: 'Failed to generate fitness plan' },
      { status: 500 }
    );
  }
}

