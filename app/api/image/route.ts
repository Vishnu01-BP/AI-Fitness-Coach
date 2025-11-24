import { NextResponse } from 'next/server';
import { generateExerciseImage, generateMealImage } from '@/lib/image-generation-service';

export async function POST(request: Request) {
  try {
    const { name, type } = await request.json();

    if (!name || !type) {
      return NextResponse.json(
        { error: 'Name and type are required' },
        { status: 400 }
      );
    }

    let imageUrl: string | null = null;

    if (type === 'exercise') {
      imageUrl = await generateExerciseImage(name);
    } else if (type === 'meal') {
      imageUrl = await generateMealImage(name);
    } else {
      return NextResponse.json(
        { error: 'Invalid type. Must be "exercise" or "meal"' },
        { status: 400 }
      );
    }

    if (!imageUrl) {
      // Return a graceful response instead of error
      // This allows the UI to handle it nicely (e.g., show a placeholder)
      return NextResponse.json(
        { 
          imageUrl: null,
          message: 'Image generation is currently unavailable. Replicate uses pay-as-you-go pricing. Add credits to enable image generation.',
          fallback: true
        },
        { status: 200 }
      );
    }

    return NextResponse.json({ imageUrl });
  } catch (error) {
    console.error('Error generating image:', error);
    return NextResponse.json(
      { error: 'Failed to generate image' },
      { status: 500 }
    );
  }
}

