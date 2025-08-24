'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  Download, 
  Share2, 
  Calendar, 
  Play, 
  Filter,
  Video,
  Clock,
  Eye
} from 'lucide-react';
import { useState } from 'react';

const videos = [
  {
    id: '1',
    title: '5 Façons de Gagner de l\'Argent en Ligne',
    agent: 'Argent en Ligne',
    createdAt: '2025-01-10',
    duration: '45s',
    views: '12.5K',
    status: 'published',
    thumbnail: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
  },
  {
    id: '2',
    title: 'Top 3 Outils IA du Moment',
    agent: 'Outils IA',
    createdAt: '2025-01-09',
    duration: '52s',
    views: '8.2K',
    status: 'draft',
    thumbnail: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
  },
  {
    id: '3',
    title: 'Crypto News Aujourd\'hui',
    agent: 'Crypto Actualités',
    createdAt: '2025-01-08',
    duration: '38s',
    views: '15.1K',
    status: 'published',
    thumbnail: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
  },
];

export default function LibraryPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredVideos = videos.filter(video =>
    video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    video.agent.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Bibliothèque</h1>
          <p className="text-slate-400 mt-1">Toutes vos vidéos créées</p>
        </div>
        <Badge variant="secondary" className="bg-primary/20 text-primary">
          {filteredVideos.length} vidéos
        </Badge>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
          <Input
            placeholder="Rechercher dans vos vidéos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-slate-800 border-slate-700 text-white"
          />
        </div>
        <Button variant="outline" className="border-slate-600">
          <Filter className="w-4 h-4 mr-2" />
          Filtres
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVideos.map((video) => (
          <Card key={video.id} className="bg-slate-800 border-slate-700 overflow-hidden">
            <div className="aspect-[9/16] relative">
              <img 
                src={video.thumbnail} 
                alt={video.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute top-4 right-4">
                <Badge 
                  variant={video.status === 'published' ? 'secondary' : 'outline'}
                  className={video.status === 'published' ? 'bg-green-500/20 text-green-400' : 'bg-orange-500/20 text-orange-400'}
                >
                  {video.status === 'published' ? 'Publié' : 'Brouillon'}
                </Badge>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center justify-between text-white text-sm">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {video.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {video.views}
                  </div>
                </div>
              </div>
            </div>

            <CardHeader>
              <CardTitle className="text-white text-sm">{video.title}</CardTitle>
              <CardDescription>
                {video.agent} • {video.createdAt}
              </CardDescription>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="flex gap-2">
                <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90">
                  <Play className="w-4 h-4 mr-2" />
                  Voir
                </Button>
                <Button variant="outline" size="sm" className="border-slate-600">
                  <Download className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" className="border-slate-600">
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}