import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const videoId = params.id.replace('.mp4', '');
    console.log('📥 Download request for video:', videoId);

    // Check if we have real services available
    const hasRealServices = process.env.OPENAI_API_KEY && 
                           process.env.ELEVENLABS_API_KEY && 
                           process.env.PEXELS_API_KEY;

    if (!hasRealServices) {
      console.log('⚠️ No real services - returning placeholder');
      return NextResponse.json(
        { 
          error: 'Video download not available in simulator mode',
          message: 'Add your API keys to .env to enable real video generation and download'
        },
        { status: 404 }
      );
    }

    // In a real implementation, this would fetch the actual video file
    // For now, we'll create a simple placeholder response
    console.log('🎬 Real services available - would download actual video');
    
    return NextResponse.json(
      { 
        error: 'Video file not found',
        message: 'Video rendering is simulated. Real video files would be stored in S3 or similar storage.',
        videoId: videoId
      },
      { status: 404 }
    );

  } catch (error) {
    console.error('❌ Video download error:', error);
    return NextResponse.json(
      { error: 'Failed to download video' },
      { status: 500 }
    );
  }
}