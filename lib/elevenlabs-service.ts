import { ElevenLabsClient } from '@elevenlabs/elevenlabs-js';

const client = new ElevenLabsClient({
  apiKey: process.env.ELEVENLABS_API_KEY || '',
});

export async function generateSpeech(text: string): Promise<ArrayBuffer | null> {
  try {
    const audio = await client.textToSpeech.convert(
      '21m00Tcm4TlvDq8ikWAM', // Default voice ID (Rachel)
      {
        text: text,
        model_id: 'eleven_monolingual_v1',
      }
    );

    return audio;
  } catch (error) {
    console.error('Error generating speech:', error);
    return null;
  }
}

export function createAudioUrl(audioBuffer: ArrayBuffer): string {
  const blob = new Blob([audioBuffer], { type: 'audio/mpeg' });
  return URL.createObjectURL(blob);
}

