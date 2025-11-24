import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export async function GET() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { 
        error: 'GEMINI_API_KEY is not set',
        message: 'Please add GEMINI_API_KEY to your .env.local file'
      },
      { status: 400 }
    );
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    
    // Try a simple generation to verify API key
    // Use a common model name that should work
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model.generateContent('Say "API test successful"');
    const testResult = await result.response.text();

    return NextResponse.json({
      success: true,
      apiKeySet: true,
      testResult,
      message: 'API key is valid and working!',
      modelUsed: 'gemini-1.5-flash'
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        error: 'API key validation failed',
        message: error.message || String(error),
        details: 'Please check your GEMINI_API_KEY in .env.local and ensure it is valid'
      },
      { status: 500 }
    );
  }
}

