import { supabase } from './supabase';
import { FitnessPlan } from '@/types';

export async function savePlan(plan: FitnessPlan): Promise<string | null> {
  try {
    const { data, error } = await supabase
      .from('plans')
      .insert({
        user_data: plan.userData,
        workout_plan: plan.workoutPlan,
        diet_plan: plan.dietPlan,
        tips: plan.tips,
      })
      .select('id')
      .single();

    if (error) {
      console.error('Error saving plan:', error);
      return null;
    }

    return data.id;
  } catch (error) {
    console.error('Error saving plan:', error);
    return null;
  }
}

export async function getPlan(id: string): Promise<FitnessPlan | null> {
  try {
    const { data, error } = await supabase
      .from('plans')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching plan:', error);
      return null;
    }

    return {
      id: data.id,
      userData: data.user_data,
      workoutPlan: data.workout_plan,
      dietPlan: data.diet_plan,
      tips: data.tips,
      createdAt: data.created_at,
    };
  } catch (error) {
    console.error('Error fetching plan:', error);
    return null;
  }
}

