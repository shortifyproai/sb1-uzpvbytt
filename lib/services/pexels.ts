export interface MediaSearchOptions {
  query: string;
  type: 'photo' | 'video';
  orientation?: 'portrait' | 'landscape' | 'square';
  size?: 'small' | 'medium' | 'large';
  perPage?: number;
}

export interface MediaAsset {
  id: number;
  url: string;
  thumbnailUrl: string;
  width: number;
  height: number;
  duration?: number; // for videos
  type: 'photo' | 'video';
}

export async function searchMedia(options: MediaSearchOptions): Promise<MediaAsset[]> {
  if (!process.env.PEXELS_API_KEY) {
    // Fallback to simulator with placeholder images
    const placeholders = [
      'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
      'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
      'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
      'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
      'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
    ];

    return placeholders.map((url, index) => ({
      id: index + 1,
      url,
      thumbnailUrl: url,
      width: 400,
      height: 600,
      type: 'photo' as const,
    }));
  }

  const endpoint = options.type === 'video' 
    ? 'https://api.pexels.com/videos/search'
    : 'https://api.pexels.com/v1/search';

  try {
    const params = new URLSearchParams({
      query: options.query,
      per_page: (options.perPage || 10).toString(),
      orientation: options.orientation || 'portrait',
      size: options.size || 'medium',
    });

    const response = await fetch(`${endpoint}?${params}`, {
      headers: {
        'Authorization': process.env.PEXELS_API_KEY!,
      },
    });

    if (!response.ok) {
      throw new Error(`Pexels API error: ${response.status}`);
    }

    const data = await response.json();
    const items = options.type === 'video' ? data.videos : data.photos;

    return items.map((item: any) => ({
      id: item.id,
      url: options.type === 'video' 
        ? item.video_files.find((f: any) => f.quality === 'hd')?.link || item.video_files[0]?.link
        : item.src.large2x,
      thumbnailUrl: options.type === 'video' ? item.image : item.src.medium,
      width: item.width,
      height: item.height,
      duration: options.type === 'video' ? item.duration : undefined,
      type: options.type,
    }));
  } catch (error) {
    console.error('Pexels API Error:', error);
    // Fallback to simulator on error
    return [{
      id: 1,
      url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
      thumbnailUrl: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
      width: 400,
      height: 600,
      type: 'photo',
    }];
  }
}

export async function getCuratedMedia(type: 'photo' | 'video' = 'photo', perPage: number = 15): Promise<MediaAsset[]> {
  if (!process.env.PEXELS_API_KEY) {
    return searchMedia({ query: 'business', type, perPage });
  }

  const endpoint = type === 'video' 
    ? 'https://api.pexels.com/videos/popular'
    : 'https://api.pexels.com/v1/curated';

  try {
    const response = await fetch(`${endpoint}?per_page=${perPage}&orientation=portrait`, {
      headers: {
        'Authorization': process.env.PEXELS_API_KEY!,
      },
    });

    if (!response.ok) {
      throw new Error(`Pexels API error: ${response.status}`);
    }

    const data = await response.json();
    const items = type === 'video' ? data.videos : data.photos;

    return items.map((item: any) => ({
      id: item.id,
      url: type === 'video' 
        ? item.video_files.find((f: any) => f.quality === 'hd')?.link || item.video_files[0]?.link
        : item.src.large2x,
      thumbnailUrl: type === 'video' ? item.image : item.src.medium,
      width: item.width,
      height: item.height,
      duration: type === 'video' ? item.duration : undefined,
      type,
    }));
  } catch (error) {
    console.error('Error fetching curated media:', error);
    return searchMedia({ query: 'business', type, perPage });
  }
}