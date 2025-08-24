export interface VoiceOptions {
  text: string;
  voiceId?: string;
  language: string;
  stability?: number;
  similarityBoost?: number;
}

export interface GeneratedAudio {
  audioUrl: string;
  duration: number;
  voiceId: string;
}

const VOICE_IDS = {
  fr: {
    male: 'pNInz6obpgDQGcFmaJgB', // Adam (English) - replace with French voice ID
    female: 'EXAVITQu4vr4xnSDxMaL', // Bella (English) - replace with French voice ID
  },
  en: {
    male: 'pNInz6obpgDQGcFmaJgB', // Adam
    female: 'EXAVITQu4vr4xnSDxMaL', // Bella
  },
};

export async function generateVoice(options: VoiceOptions): Promise<GeneratedAudio> {
  if (!process.env.ELEVENLABS_API_KEY) {
    // Fallback to simulator
    return {
      audioUrl: '/placeholder-audio.mp3',
      duration: Math.floor(options.text.length / 10), // Rough estimate
      voiceId: 'simulator',
    };
  }

  const voiceId = options.voiceId || VOICE_IDS[options.language as keyof typeof VOICE_IDS]?.female || VOICE_IDS.en.female;

  try {
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
      method: 'POST',
      headers: {
        'Accept': 'audio/mpeg',
        'Content-Type': 'application/json',
        'xi-api-key': process.env.ELEVENLABS_API_KEY!,
      },
      body: JSON.stringify({
        text: options.text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: {
          stability: options.stability || 0.5,
          similarity_boost: options.similarityBoost || 0.75,
          style: 0.0,
          use_speaker_boost: true,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`ElevenLabs API error: ${response.status}`);
    }

    const audioBuffer = await response.arrayBuffer();
    
    // In a real implementation, you'd save this to S3 or similar
    // For now, we'll create a data URL (not recommended for production)
    const audioBlob = new Blob([audioBuffer], { type: 'audio/mpeg' });
    const audioUrl = URL.createObjectURL(audioBlob);

    return {
      audioUrl,
      duration: Math.floor(options.text.length / 10), // Rough estimate
      voiceId,
    };
  } catch (error) {
    console.error('ElevenLabs API Error:', error);
    // Fallback to simulator on error
    return {
      audioUrl: '/placeholder-audio.mp3',
      duration: Math.floor(options.text.length / 10),
      voiceId: 'error',
    };
  }
}

export async function getAvailableVoices() {
  if (!process.env.ELEVENLABS_API_KEY) {
    return [];
  }

  try {
    const response = await fetch('https://api.elevenlabs.io/v1/voices', {
      headers: {
        'xi-api-key': process.env.ELEVENLABS_API_KEY!,
      },
    });

    if (!response.ok) {
      throw new Error(`ElevenLabs API error: ${response.status}`);
    }

    const data = await response.json();
    return data.voices;
  } catch (error) {
    console.error('Error fetching voices:', error);
    return [];
  }
}