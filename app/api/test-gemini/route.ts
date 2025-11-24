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
    
    // Try to list models to verify API key
    const models = await genAI.listModels();
    const modelNames = models.map((model: any) => model.name);

    // Try a simple generation with the first available model
    let testResult = null;
    if (modelNames.length > 0) {
      // Extract model name (format is usually "models/gemini-1.5-flash")
      const firstModelName = modelNames[0].replace('models/', '');
      const model = genAI.getGenerativeModel({ model: firstModelName });
      const result = await model.generateContent('Say "API test successful"');
      testResult = await result.response.text();
    }

    return NextResponse.json({
      success: true,
      apiKeySet: true,
      availableModels: modelNames,
      testResult,
      message: 'API key is valid and working!'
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

