import { NextResponse } from 'next/server';
import { generateMotivationQuote } from '@/lib/gemini-service';

export async function GET() {
  try {
    const quote = await generateMotivationQuote();
    return NextResponse.json({ quote });
  } catch (error) {
    console.error('Error generating motivation quote:', error);
    return NextResponse.json(
      { quote: "Your body can do it. It's your mind you need to convince." },
      { status: 200 }
    );
  }
}

