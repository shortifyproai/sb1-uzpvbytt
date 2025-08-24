import { NextRequest, NextResponse } from 'next/server';
import { generateScript } from '@/lib/services/openai';
import { generateVoice } from '@/lib/services/elevenlabs';
import { searchMedia } from '@/lib/services/pexels';
import { renderVideo } from '@/lib/services/video-renderer';

export async function POST(request: NextRequest) {
  try {
    console.log('🚀 Starting video generation...');
    const body = await request.json();
    const { prompt, agent, template, language = 'fr' } = body;
    console.log('📝 Request data:', { prompt, agent, template, language });

    if (!prompt || !agent || !template) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Step 1: Generate script
    console.log('📜 Generating script...');
    const script = await generateScript({
      prompt,
      agent,
      language,
      duration: 60, // 60 seconds default
    });
    console.log('✅ Script generated:', script.title);

    // Step 2: Generate voice
    console.log('🎤 Generating voice...');
    const audio = await generateVoice({
      text: script.script,
      language,
    });
    console.log('✅ Voice generated:', audio.duration + 's');

    // Step 3: Get visuals
    console.log('🖼️ Fetching visuals...');
    const visuals = await searchMedia({
      query: extractKeywords(prompt),
      type: 'photo',
      orientation: 'portrait',
      perPage: 5,
    });
    console.log('✅ Visuals fetched:', visuals.length + ' items');

    // Step 4: Render video
    console.log('🎬 Rendering video...');
    const video = await renderVideo({
      script,
      audio,
      visuals,
      template,
    });
    console.log('✅ Video rendered:', video);

    return NextResponse.json({
      success: true,
      video,
      credits_used: 22, // Total credits used
      breakdown: {
        script: 3,
        voice: 4,
        visuals: 8,
        captions: 2,
        export: 5,
      },
    });

  } catch (error) {
    console.error('Generation error:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to generate video',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

function extractKeywords(prompt: string): string {
  // Simple keyword extraction - in a real implementation, use NLP
  const words = prompt.toLowerCase().split(' ');
  const stopWords = ['le', 'la', 'les', 'un', 'une', 'des', 'de', 'du', 'et', 'ou', 'mais', 'donc', 'car', 'ni', 'or'];
  const keywords = words.filter(word => 
    word.length > 3 && 
    !stopWords.includes(word) &&
    !/^\d+$/.test(word)
  );
  return keywords.slice(0, 3).join(' ') || 'business';
}