import { ElevenLabsClient } from '@elevenlabs/elevenlabs-js';

const client = new ElevenLabsClient({
  apiKey: process.env.ELEVENLABS_API_KEY || '',
});

export async function generateSpeech(text: string): Promise<ArrayBuffer | null> {
  try {
    const audioStream = await client.textToSpeech.convert(
      '21m00Tcm4TlvDq8ikWAM', // Default voice ID (Rachel)
      {
        text: text,
        modelId: 'eleven_monolingual_v1',
      }
    );

    // Convert ReadableStream to ArrayBuffer
    const reader = audioStream.getReader();
    const chunks: Uint8Array[] = [];
    
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) chunks.push(value);
    }

    // Combine all chunks into a single ArrayBuffer
    const totalLength = chunks.reduce((acc, chunk) => acc + chunk.length, 0);
    const result = new Uint8Array(totalLength);
    let offset = 0;
    for (const chunk of chunks) {
      result.set(chunk, offset);
      offset += chunk.length;
    }

    return result.buffer;
  } catch (error) {
    console.error('Error generating speech:', error);
    return null;
  }
}

export function createAudioUrl(audioBuffer: ArrayBuffer): string {
  const blob = new Blob([audioBuffer], { type: 'audio/mpeg' });
  return URL.createObjectURL(blob);
}

