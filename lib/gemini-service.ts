import { GoogleGenerativeAI } from '@google/generative-ai';
import { UserData, WorkoutPlan, DietPlan, AITips } from '@/types';

const apiKey = process.env.GEMINI_API_KEY || '';

if (!apiKey) {
  console.warn('⚠️ GEMINI_API_KEY is not set in environment variables');
}

const genAI = new GoogleGenerativeAI(apiKey);

// List of free tier models to try in order (updated with correct names)
const FREE_TIER_MODELS = [
  'gemini-1.5-flash',
  'gemini-1.5-flash-latest',
  'gemini-1.5-pro',
  'gemini-1.5-pro-latest',
  'gemini-pro',
  'gemini-pro-latest',
  'gemini-1.0-pro',
  'gemini-1.0-pro-latest',
];

// Helper function to list available models (for debugging)
async function listAvailableModels(): Promise<string[]> {
  try {
    // Note: listModels might not be available in all SDK versions
    // If it fails, we'll just use the default list
    if (typeof (genAI as any).listModels === 'function') {
      const models = await (genAI as any).listModels();
      return models.map((model: any) => {
        // Extract model name (format might be "models/gemini-1.5-flash" or just "gemini-1.5-flash")
        const name = model.name || model;
        return name.replace('models/', '');
      });
    }
  } catch (error) {
    console.warn('Could not list models:', error);
  }
  return [];
}

// Helper function to sleep/delay
function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Helper function to try multiple models with fallback and retry logic
async function tryGenerateWithFallback(
  prompt: string,
  parseFunction: (text: string) => any,
  maxRetries: number = 3
): Promise<any> {
  // Check if API key is set
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not set. Please add it to your .env.local file.');
  }

  let lastError: Error | null = null;

  // Use the default list of models
  const modelsToTry = [...FREE_TIER_MODELS];

  for (const modelName of modelsToTry) {
    // Retry logic for each model
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        if (attempt > 1) {
          // Exponential backoff: wait 1s, 2s, 4s
          const delay = Math.min(1000 * Math.pow(2, attempt - 2), 5000);
          console.log(`Retrying ${modelName} (attempt ${attempt}/${maxRetries}) after ${delay}ms...`);
          await sleep(delay);
        } else {
          console.log(`Trying model: ${modelName}`);
        }

        const model = genAI.getGenerativeModel({ 
          model: modelName,
        });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        
        console.log(`✅ Successfully used model: ${modelName}`);
        return parseFunction(text);
      } catch (error: any) {
        const errorMsg = error.message || String(error);
        
        // Check if it's an API key issue (don't retry)
        if (errorMsg.includes('API_KEY') || errorMsg.includes('401') || errorMsg.includes('403')) {
          throw new Error('Invalid or unauthorized API key. Please check your GEMINI_API_KEY in .env.local');
        }
        
        // Check if it's a rate limit (429) - retry with longer delay
        if (errorMsg.includes('429') || errorMsg.includes('rate limit') || errorMsg.includes('quota')) {
          if (attempt < maxRetries) {
            const delay = 5000 * attempt; // Longer delay for rate limits
            console.warn(`Rate limit hit for ${modelName}, waiting ${delay}ms before retry...`);
            await sleep(delay);
            continue;
          }
        }
        
        // For 404 or other errors, log and try next attempt or next model
        if (attempt === maxRetries) {
          console.warn(`Model ${modelName} failed after ${maxRetries} attempts:`, errorMsg);
          lastError = error;
        } else {
          console.warn(`Model ${modelName} failed (attempt ${attempt}/${maxRetries}):`, errorMsg);
        }
      }
    }
  }

  // If all models failed, provide helpful error message
  const errorMessage = lastError?.message || 'All models failed';
  throw new Error(`Failed to generate content after trying all models. ${errorMessage}. Please check your GEMINI_API_KEY and ensure it has access to Gemini models.`);
}

export async function generateWorkoutPlan(userData: UserData): Promise<WorkoutPlan> {
  const prompt = `You are an expert fitness coach. Generate a personalized 7-day workout plan in JSON format based on the following user information:

Name: ${userData.name}
Age: ${userData.age}
Gender: ${userData.gender}
Height: ${userData.height} cm
Weight: ${userData.weight} kg
Fitness Goal: ${userData.fitnessGoal}
Fitness Level: ${userData.fitnessLevel}
Workout Location: ${userData.workoutLocation}
${userData.medicalHistory ? `Medical History: ${userData.medicalHistory}` : ''}
${userData.stressLevel ? `Stress Level: ${userData.stressLevel}` : ''}

Generate a detailed 7-day workout plan. Each day should have:
- Day name (e.g., "Monday", "Tuesday")
- List of exercises with:
  - Exercise name
  - Number of sets
  - Number of reps (or duration for cardio)
  - Rest time between sets
  - Brief description

Consider the workout location (${userData.workoutLocation}) and fitness level (${userData.fitnessLevel}).

Return ONLY valid JSON in this exact format:
{
  "plan": [
    {
      "day": "Monday",
      "exercises": [
        {
          "name": "Exercise Name",
          "sets": 3,
          "reps": 12,
          "restTime": "60 seconds",
          "description": "Brief description"
        }
      ],
      "duration": "45 minutes"
    }
  ],
  "summary": "Brief overview of the workout plan"
}`;

  try {
    return await tryGenerateWithFallback(prompt, (text) => {
      // Extract JSON from markdown code blocks if present
      const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/) || text.match(/```\s*([\s\S]*?)\s*```/);
      const jsonText = jsonMatch ? jsonMatch[1] : text;
      const plan = JSON.parse(jsonText.trim());
      return plan as WorkoutPlan;
    });
  } catch (error) {
    console.error('Error generating workout plan:', error);
    throw new Error('Failed to generate workout plan');
  }
}

export async function generateDietPlan(userData: UserData): Promise<DietPlan> {
  const prompt = `You are an expert nutritionist. Generate a personalized daily diet plan in JSON format based on the following user information:

Name: ${userData.name}
Age: ${userData.age}
Gender: ${userData.gender}
Height: ${userData.height} cm
Weight: ${userData.weight} kg
Fitness Goal: ${userData.fitnessGoal}
Dietary Preferences: ${userData.dietaryPreferences}
Fitness Level: ${userData.fitnessLevel}

Generate a detailed daily meal plan that includes:
- Breakfast (2-3 items)
- Lunch (2-3 items)
- Dinner (2-3 items)
- Snacks (1-2 items)

Each meal item should have:
- Food name
- Portion size
- Approximate calories
- Brief description

The diet should align with ${userData.dietaryPreferences} preferences and support the goal of ${userData.fitnessGoal}.

Return ONLY valid JSON in this exact format:
{
  "breakfast": [
    {
      "name": "Food Name",
      "portion": "1 serving",
      "calories": 300,
      "description": "Brief description"
    }
  ],
  "lunch": [...],
  "dinner": [...],
  "snacks": [...],
  "dailyCalories": 2000,
  "summary": "Brief overview of the diet plan"
}`;

  try {
    return await tryGenerateWithFallback(prompt, (text) => {
      // Extract JSON from markdown code blocks if present
      const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/) || text.match(/```\s*([\s\S]*?)\s*```/);
      const jsonText = jsonMatch ? jsonMatch[1] : text;
      const plan = JSON.parse(jsonText.trim());
      return plan as DietPlan;
    });
  } catch (error) {
    console.error('Error generating diet plan:', error);
    throw new Error('Failed to generate diet plan');
  }
}

export async function generateAITips(userData: UserData): Promise<AITips> {
  const prompt = `You are an expert fitness and wellness coach. Generate personalized tips in JSON format based on the following user information:

Name: ${userData.name}
Age: ${userData.age}
Fitness Goal: ${userData.fitnessGoal}
Fitness Level: ${userData.fitnessLevel}
${userData.stressLevel ? `Stress Level: ${userData.stressLevel}` : ''}

Generate:
- 3-4 lifestyle tips
- 2-3 posture tips
- 3-4 motivational quotes/tips

Return ONLY valid JSON in this exact format:
{
  "lifestyle": ["Tip 1", "Tip 2", "Tip 3"],
  "posture": ["Tip 1", "Tip 2"],
  "motivation": ["Quote 1", "Quote 2", "Quote 3"]
}`;

  try {
    return await tryGenerateWithFallback(prompt, (text) => {
      // Extract JSON from markdown code blocks if present
      const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/) || text.match(/```\s*([\s\S]*?)\s*```/);
      const jsonText = jsonMatch ? jsonMatch[1] : text;
      const tips = JSON.parse(jsonText.trim());
      return tips as AITips;
    });
  } catch (error) {
    console.error('Error generating tips:', error);
    throw new Error('Failed to generate tips');
  }
}

export async function generateMotivationQuote(): Promise<string> {
  const prompt = `Generate a short, inspiring fitness motivation quote (1-2 sentences). Make it encouraging and specific to fitness/health. Return only the quote text, no JSON, no markdown.`;

  try {
    return await tryGenerateWithFallback(prompt, (text) => {
      return text.trim();
    });
  } catch (error) {
    console.error('Error generating motivation quote:', error);
    // Return fallback quote if all models fail
    return "Your body can do it. It's your mind you need to convince.";
  }
}

