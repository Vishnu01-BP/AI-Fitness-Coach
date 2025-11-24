import Replicate from 'replicate';

const replicateApiKey = process.env.REPLICATE_API_KEY || '';

const replicate = replicateApiKey ? new Replicate({
  auth: replicateApiKey,
}) : null;

export async function generateExerciseImage(exerciseName: string): Promise<string | null> {
  // Check if Replicate is configured
  if (!replicate || !replicateApiKey) {
    console.warn('Replicate API key not set, skipping image generation');
    return null;
  }

  try {
    // Using Stable Diffusion for exercise images
    const output = await replicate.run(
      'stability-ai/stable-diffusion:db21e45d3f7023abc2a46ee38a23973f6dce16bb082a930b0c49861f96d1e5bf',
      {
        input: {
          prompt: `Professional fitness photography, ${exerciseName}, gym setting, high quality, realistic, detailed`,
          num_outputs: 1,
          aspect_ratio: '1:1',
        },
      }
    ) as string[];

    return output[0] || null;
  } catch (error: any) {
    const errorMsg = error?.message || String(error);
    
    // Handle payment/credit issues gracefully
    if (errorMsg.includes('402') || errorMsg.includes('Payment Required') || errorMsg.includes('Insufficient credit')) {
      console.warn('Replicate: Insufficient credits. Replicate uses pay-as-you-go pricing. Add credits at https://replicate.com/account/billing');
      return null;
    }
    
    // Handle rate limits
    if (errorMsg.includes('429') || errorMsg.includes('rate limit')) {
      console.warn('Replicate: Rate limit exceeded. Please try again later.');
      return null;
    }
    
    // Other errors
    console.error('Error generating exercise image:', errorMsg);
    return null;
  }
}

export async function generateMealImage(mealName: string): Promise<string | null> {
  // Check if Replicate is configured
  if (!replicate || !replicateApiKey) {
    console.warn('Replicate API key not set, skipping image generation');
    return null;
  }

  try {
    // Using Stable Diffusion for food images
    const output = await replicate.run(
      'stability-ai/stable-diffusion:db21e45d3f7023abc2a46ee38a23973f6dce16bb082a930b0c49861f96d1e5bf',
      {
        input: {
          prompt: `Professional food photography, ${mealName}, appetizing, high quality, realistic, detailed, food styling`,
          num_outputs: 1,
          aspect_ratio: '1:1',
        },
      }
    ) as string[];

    return output[0] || null;
  } catch (error: any) {
    const errorMsg = error?.message || String(error);
    
    // Handle payment/credit issues gracefully
    if (errorMsg.includes('402') || errorMsg.includes('Payment Required') || errorMsg.includes('Insufficient credit')) {
      console.warn('Replicate: Insufficient credits. Replicate uses pay-as-you-go pricing. Add credits at https://replicate.com/account/billing');
      return null;
    }
    
    // Handle rate limits
    if (errorMsg.includes('429') || errorMsg.includes('rate limit')) {
      console.warn('Replicate: Rate limit exceeded. Please try again later.');
      return null;
    }
    
    // Other errors
    console.error('Error generating meal image:', errorMsg);
    return null;
  }
}

