export interface UserData {
  name: string;
  age: number;
  gender: string;
  height: number; // in cm
  weight: number; // in kg
  fitnessGoal: string;
  fitnessLevel: "Beginner" | "Intermediate" | "Advanced";
  workoutLocation: "Home" | "Gym" | "Outdoor";
  dietaryPreferences: "Veg" | "Non-Veg" | "Vegan" | "Keto";
  medicalHistory?: string;
  stressLevel?: string;
}

export interface Exercise {
  name: string;
  sets: number;
  reps: number;
  restTime: string;
  description?: string;
}

export interface WorkoutDay {
  day: string;
  exercises: Exercise[];
  duration?: string;
}

export interface WorkoutPlan {
  plan: WorkoutDay[];
  summary?: string;
}

export interface Meal {
  name: string;
  portion: string;
  calories?: number;
  description?: string;
}

export interface DietPlan {
  breakfast: Meal[];
  lunch: Meal[];
  dinner: Meal[];
  snacks: Meal[];
  dailyCalories?: number;
  summary?: string;
}

export interface AITips {
  lifestyle: string[];
  posture: string[];
  motivation: string[];
}

export interface FitnessPlan {
  id?: string;
  userData: UserData;
  workoutPlan: WorkoutPlan;
  dietPlan: DietPlan;
  tips: AITips;
  createdAt?: string;
}

