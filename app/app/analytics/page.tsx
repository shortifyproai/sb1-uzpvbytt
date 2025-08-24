'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  Eye, 
  Heart, 
  Share2, 
  Users, 
  Calendar,
  BarChart3,
  PieChart
} from 'lucide-react';

const stats = [
  {
    title: 'Vues totales',
    value: '124.5K',
    change: '+12%',
    icon: Eye,
    color: 'text-blue-500',
  },
  {
    title: 'Likes',
    value: '8.2K',
    change: '+8%',
    icon: Heart,
    color: 'text-red-500',
  },
  {
    title: 'Partages',
    value: '1.5K',
    change: '+15%',
    icon: Share2,
    color: 'text-green-500',
  },
  {
    title: 'Abonnés',
    value: '2.1K',
    change: '+5%',
    icon: Users,
    color: 'text-purple-500',
  },
];

const topVideos = [
  {
    title: '5 Façons de Gagner de l\'Argent',
    views: '45.2K',
    likes: '3.1K',
    platform: 'TikTok',
  },
  {
    title: 'Top 3 Outils IA',
    views: '32.8K',
    likes: '2.4K',
    platform: 'Instagram',
  },
  {
    title: 'Crypto News du Jour',
    views: '28.5K',
    likes: '1.9K',
    platform: 'YouTube',
  },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Analytiques</h1>
        <p className="text-slate-400 mt-1">Suivez les performances de vos vidéos</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="bg-slate-800 border-slate-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <p className="text-xs text-green-400">
                {stat.change} ce mois
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Performances par plateforme
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-300">TikTok</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div className="w-3/4 h-full bg-primary rounded-full" />
                  </div>
                  <span className="text-white text-sm">75%</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Instagram</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div className="w-1/2 h-full bg-accent rounded-full" />
                  </div>
                  <span className="text-white text-sm">50%</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-300">YouTube</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div className="w-1/3 h-full bg-red-500 rounded-full" />
                  </div>
                  <span className="text-white text-sm">33%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Top vidéos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topVideos.map((video, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                  <div>
                    <h4 className="font-medium text-white text-sm">{video.title}</h4>
                    <div className="flex items-center gap-4 text-xs text-slate-400 mt-1">
                      <span>{video.views} vues</span>
                      <span>{video.likes} likes</span>
                    </div>
                  </div>
                  <Badge variant="outline" className="border-slate-600 text-slate-400">
                    {video.platform}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}