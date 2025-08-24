'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Search,
  Play,
  Eye,
  Star,
  Clock,
  Video,
  Wand2,
  Layout,
  Presentation,
  Gamepad2,
  TrendingUp,
  CheckSquare,
  PenTool,
  Smartphone,
  List,
  Newspaper,
  Heart
} from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

const templates = [
  {
    id: 'faceless-broll',
    name: 'B-roll + Sous-titres',
    description: 'Vidéo avec b-roll et sous-titres stylisés',
    category: 'Faceless',
    icon: Video,
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/20',
    popularity: 95,
    videosGenerated: 2150,
    avgViews: '52K',
    duration: '30-60s',
    preview: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
  },
  {
    id: 'animated-slides',
    name: 'Slides Animées',
    description: 'Présentation avec slides et animations',
    category: 'Présentation',
    icon: Presentation,
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/20',
    popularity: 88,
    videosGenerated: 1850,
    avgViews: '45K',
    duration: '45-90s',
    preview: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
  },
  {
    id: 'gameplay-overlay',
    name: 'Overlay Gaming',
    description: 'Overlay pour gameplay avec commentaires',
    category: 'Gaming',
    icon: Gamepad2,
    color: 'text-green-500',
    bgColor: 'bg-green-500/20',
    popularity: 82,
    videosGenerated: 1420,
    avgViews: '68K',
    duration: '60-120s',
    preview: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
  },
  {
    id: 'market-ticker',
    name: 'Ticker Marché',
    description: 'Affichage type ticker financier (avec disclaimer)',
    category: 'Finance',
    icon: TrendingUp,
    color: 'text-orange-500',
    bgColor: 'bg-orange-500/20',
    popularity: 79,
    videosGenerated: 1280,
    avgViews: '41K',
    duration: '30-45s',
    preview: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
  },
  {
    id: 'checklist',
    name: 'Liste à Cocher',
    description: 'Format liste avec éléments qui s\'affichent',
    category: 'Éducatif',
    icon: CheckSquare,
    color: 'text-cyan-500',
    bgColor: 'bg-cyan-500/20',
    popularity: 76,
    videosGenerated: 1150,
    avgViews: '38K',
    duration: '45-75s',
    preview: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
  },
  {
    id: 'whiteboard',
    name: 'Tableau Blanc',
    description: 'Style tableau blanc avec animations d\'écriture',
    category: 'Éducatif',
    icon: PenTool,
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-500/20',
    popularity: 73,
    videosGenerated: 980,
    avgViews: '35K',
    duration: '60-90s',
    preview: 'https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
  },
  {
    id: 'device-mockup',
    name: 'Mockup Appareil',
    description: 'Présentation sur écran de téléphone/ordinateur',
    category: 'Tech',
    icon: Smartphone,
    color: 'text-pink-500',
    bgColor: 'bg-pink-500/20',
    popularity: 70,
    videosGenerated: 850,
    avgViews: '32K',
    duration: '30-60s',
    preview: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
  },
  {
    id: 'listicle',
    name: 'Top Liste',
    description: 'Format top liste avec compteur',
    category: 'Divertissement',
    icon: List,
    color: 'text-red-500',
    bgColor: 'bg-red-500/20',
    popularity: 67,
    videosGenerated: 720,
    avgViews: '48K',
    duration: '45-90s',
    preview: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
  },
  {
    id: 'news-explainer',
    name: 'Actualité Expliquée',
    description: 'Format actualité avec éléments graphiques',
    category: 'Actualités',
    icon: Newspaper,
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-500/20',
    popularity: 64,
    videosGenerated: 650,
    avgViews: '29K',
    duration: '60-120s',
    preview: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
  },
  {
    id: 'beauty-routine',
    name: 'Routine Beauté',
    description: 'Format spécialisé pour contenu beauté avec b-roll',
    category: 'Beauté',
    icon: Heart,
    color: 'text-pink-400',
    bgColor: 'bg-pink-400/20',
    popularity: 61,
    videosGenerated: 580,
    avgViews: '55K',
    duration: '45-75s',
    preview: 'https://images.pexels.com/photos/3184394/pexels-photo-3184394.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
  },
];

const categories = ['Tous', 'Faceless', 'Présentation', 'Gaming', 'Finance', 'Éducatif', 'Tech', 'Divertissement', 'Actualités', 'Beauté'];

export default function TemplatesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tous');

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Tous' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Modèles</h1>
          <p className="text-slate-400 mt-1">10+ modèles professionnels pour tous vos besoins</p>
        </div>
        <Badge variant="secondary" className="bg-primary/20 text-primary">
          {filteredTemplates.length} modèles disponibles
        </Badge>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
          <Input
            placeholder="Rechercher un modèle..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-slate-800 border-slate-700 text-white"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? "bg-primary hover:bg-primary/90" : "border-slate-600 hover:bg-slate-700"}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <Card key={template.id} className="bg-slate-800 border-slate-700 hover:bg-slate-700 transition-all duration-200 overflow-hidden">
            <div className="aspect-[9/16] relative bg-slate-700">
              <img 
                src={template.preview} 
                alt={template.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute top-4 right-4">
                <div className="flex items-center gap-1 bg-black/50 backdrop-blur px-2 py-1 rounded">
                  <Star className="w-3 h-3 text-yellow-500 fill-current" />
                  <span className="text-xs text-white">{template.popularity}%</span>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="bg-black/50 backdrop-blur text-white border-0">
                    {template.category}
                  </Badge>
                  <Button size="sm" className="bg-white/20 hover:bg-white/30 backdrop-blur">
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            <CardHeader>
              <div className="flex items-center justify-between">
                <div className={`w-10 h-10 ${template.bgColor} rounded-lg flex items-center justify-center`}>
                  <template.icon className={`h-5 w-5 ${template.color}`} />
                </div>
                <div className="flex items-center gap-1 text-sm text-slate-400">
                  <Clock className="w-4 h-4" />
                  {template.duration}
                </div>
              </div>
              <div>
                <CardTitle className="text-white">{template.name}</CardTitle>
                <CardDescription className="text-slate-300 mt-1">
                  {template.description}
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-slate-400">Vidéos créées</p>
                  <p className="font-semibold text-white">{template.videosGenerated.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-slate-400">Vues moyennes</p>
                  <p className="font-semibold text-white">{template.avgViews}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <Link href={`/app/generate?template=${template.id}`} className="flex-1">
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    <Play className="w-4 h-4 mr-2" />
                    Utiliser
                  </Button>
                </Link>
                <Button variant="outline" size="sm" className="border-slate-600 hover:bg-slate-700">
                  <Wand2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Aucun modèle trouvé</h3>
          <p className="text-slate-400">
            Essayez de modifier vos critères de recherche
          </p>
        </div>
      )}
    </div>
  );
}