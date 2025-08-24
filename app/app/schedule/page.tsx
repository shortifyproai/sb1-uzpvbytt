'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Play, Pause, Edit, Trash2, Plus } from 'lucide-react';

const scheduledVideos = [
  {
    id: '1',
    title: '5 Façons de Gagner de l\'Argent en Ligne',
    platform: 'TikTok',
    scheduledAt: '2025-01-15 14:00',
    status: 'scheduled',
    thumbnail: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
  },
  {
    id: '2',
    title: 'Top 3 Outils IA du Moment',
    platform: 'Instagram',
    scheduledAt: '2025-01-15 18:00',
    status: 'scheduled',
    thumbnail: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
  },
  {
    id: '3',
    title: 'Crypto News Aujourd\'hui',
    platform: 'YouTube',
    scheduledAt: '2025-01-16 09:00',
    status: 'published',
    thumbnail: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
  },
];

export default function SchedulePage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Planification</h1>
          <p className="text-slate-400 mt-1">Gérez vos publications programmées</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          Programmer une vidéo
        </Button>
      </div>

      <div className="grid gap-6">
        {scheduledVideos.map((video) => (
          <Card key={video.id} className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <img 
                  src={video.thumbnail} 
                  alt={video.title}
                  className="w-20 h-28 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-white mb-2">{video.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-slate-400 mb-2">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {video.scheduledAt}
                    </div>
                    <Badge variant={video.status === 'published' ? 'secondary' : 'outline'}>
                      {video.platform}
                    </Badge>
                  </div>
                  <Badge 
                    variant={video.status === 'published' ? 'secondary' : 'outline'}
                    className={video.status === 'published' ? 'bg-green-500/20 text-green-400' : 'bg-orange-500/20 text-orange-400'}
                  >
                    {video.status === 'published' ? 'Publié' : 'Programmé'}
                  </Badge>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="border-slate-600">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm" className="border-slate-600">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}