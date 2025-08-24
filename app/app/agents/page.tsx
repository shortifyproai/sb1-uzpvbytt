'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Search,
  DollarSign,
  Brain,
  TrendingUp,
  Users,
  Globe,
  Gamepad2,
  BookOpen,
  Heart,
  Car,
  Home,
  PawPrint,
  Trophy,
  Sparkles,
  Rocket,
  FileText,
  Zap,
  Star,
  Clock,
  Play
} from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

const agents = [
  {
    id: 'money-online',
    name: 'Argent en Ligne',
    description: 'Créez du contenu sur les revenus passifs et l\'entrepreneuriat en ligne',
    icon: DollarSign,
    color: 'text-green-500',
    bgColor: 'bg-green-500/20',
    category: 'Finance',
    popularity: 95,
    videosGenerated: 1250,
    avgViews: '45K',
    schedule: 'Quotidien 9h',
  },
  {
    id: 'ai-tools',
    name: 'Outils IA',
    description: 'Présentez les derniers outils d\'intelligence artificielle',
    icon: Brain,
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/20',
    category: 'Technologie',
    popularity: 92,
    videosGenerated: 980,
    avgViews: '38K',
    schedule: 'Quotidien 14h',
  },
  {
    id: 'crypto',
    name: 'Crypto Actualités',
    description: 'Suivez l\'actualité des cryptomonnaies (sans conseils financiers)',
    icon: TrendingUp,
    color: 'text-orange-500',
    bgColor: 'bg-orange-500/20',
    category: 'Finance',
    popularity: 88,
    videosGenerated: 850,
    avgViews: '42K',
    schedule: 'Quotidien 18h',
  },
  {
    id: 'affiliate-marketing',
    name: 'Marketing d\'Affiliation',
    description: 'Stratégies et conseils pour le marketing d\'affiliation',
    icon: Users,
    color: 'text-red-500',
    bgColor: 'bg-red-500/20',
    category: 'Marketing',
    popularity: 85,
    videosGenerated: 720,
    avgViews: '32K',
    schedule: 'Quotidien 16h',
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    description: 'Conseils pour créer et développer un business e-commerce',
    icon: Globe,
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/20',
    category: 'Business',
    popularity: 82,
    videosGenerated: 650,
    avgViews: '28K',
    schedule: 'Quotidien 11h',
  },
  {
    id: 'youtube-faceless',
    name: 'YouTube Faceless',
    description: 'Créez une chaîne YouTube sans montrer votre visage',
    icon: Gamepad2,
    color: 'text-pink-500',
    bgColor: 'bg-pink-500/20',
    category: 'Contenu',
    popularity: 79,
    videosGenerated: 580,
    avgViews: '35K',
    schedule: 'Quotidien 15h',
  },
  {
    id: 'freelance',
    name: 'Freelancing',
    description: 'Développez votre activité de freelance',
    icon: Rocket,
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-500/20',
    category: 'Carrière',
    popularity: 76,
    videosGenerated: 520,
    avgViews: '25K',
    schedule: 'Quotidien 10h',
  },
  {
    id: 'history',
    name: 'Histoire',
    description: 'Découvrez les événements historiques fascinants',
    icon: BookOpen,
    color: 'text-amber-600',
    bgColor: 'bg-amber-600/20',
    category: 'Éducation',
    popularity: 73,
    videosGenerated: 480,
    avgViews: '52K',
    schedule: 'Quotidien 20h',
  },
  {
    id: 'beauty',
    name: 'Beauté',
    description: 'Conseils beauté et soins personnels',
    icon: Heart,
    color: 'text-pink-400',
    bgColor: 'bg-pink-400/20',
    category: 'Lifestyle',
    popularity: 70,
    videosGenerated: 450,
    avgViews: '48K',
    schedule: 'Quotidien 17h',
  },
  {
    id: 'automotive',
    name: 'Automobile',
    description: 'Actualités et conseils automobiles',
    icon: Car,
    color: 'text-gray-500',
    bgColor: 'bg-gray-500/20',
    category: 'Lifestyle',
    popularity: 67,
    videosGenerated: 420,
    avgViews: '30K',
    schedule: 'Quotidien 12h',
  },
  {
    id: 'real-estate',
    name: 'Immobilier',
    description: 'Conseils immobiliers (sans conseils financiers)',
    icon: Home,
    color: 'text-green-600',
    bgColor: 'bg-green-600/20',
    category: 'Finance',
    popularity: 64,
    videosGenerated: 380,
    avgViews: '26K',
    schedule: 'Quotidien 13h',
  },
  {
    id: 'pets',
    name: 'Animaux',
    description: 'Conseils pour prendre soin de vos animaux de compagnie',
    icon: PawPrint,
    color: 'text-orange-400',
    bgColor: 'bg-orange-400/20',
    category: 'Lifestyle',
    popularity: 61,
    videosGenerated: 350,
    avgViews: '44K',
    schedule: 'Quotidien 19h',
  },
  {
    id: 'sports',
    name: 'Sport',
    description: 'Actualités sportives et conseils fitness',
    icon: Trophy,
    color: 'text-red-600',
    bgColor: 'bg-red-600/20',
    category: 'Lifestyle',
    popularity: 58,
    videosGenerated: 320,
    avgViews: '36K',
    schedule: 'Quotidien 8h',
  },
  {
    id: 'motivation',
    name: 'Motivation',
    description: 'Citations et conseils motivationnels',
    icon: Sparkles,
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-500/20',
    category: 'Développement',
    popularity: 55,
    videosGenerated: 290,
    avgViews: '41K',
    schedule: 'Quotidien 7h',
  },
];

const categories = ['Tous', 'Finance', 'Technologie', 'Marketing', 'Business', 'Contenu', 'Carrière', 'Éducation', 'Lifestyle', 'Développement'];

export default function AgentsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tous');

  const filteredAgents = agents.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         agent.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Tous' || agent.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Agents IA</h1>
          <p className="text-slate-400 mt-1">25 agents spécialisés pour tous vos besoins</p>
        </div>
        <Badge variant="secondary" className="bg-primary/20 text-primary">
          {filteredAgents.length} agents disponibles
        </Badge>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
          <Input
            placeholder="Rechercher un agent..."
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

      {/* Agents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAgents.map((agent) => (
          <Card key={agent.id} className="bg-slate-800 border-slate-700 hover:bg-slate-700 transition-all duration-200">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className={`w-12 h-12 ${agent.bgColor} rounded-lg flex items-center justify-center`}>
                  <agent.icon className={`h-6 w-6 ${agent.color}`} />
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm text-slate-400">{agent.popularity}%</span>
                </div>
              </div>
              <div>
                <CardTitle className="text-white">{agent.name}</CardTitle>
                <Badge variant="outline" className="mt-2 border-slate-600 text-slate-400">
                  {agent.category}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <CardDescription className="text-slate-300">
                {agent.description}
              </CardDescription>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-slate-400">Vidéos générées</p>
                  <p className="font-semibold text-white">{agent.videosGenerated.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-slate-400">Vues moyennes</p>
                  <p className="font-semibold text-white">{agent.avgViews}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Clock className="w-4 h-4" />
                <span>{agent.schedule}</span>
              </div>

              <div className="flex gap-2">
                <Link href={`/app/generate?agent=${agent.id}`} className="flex-1">
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    <Play className="w-4 h-4 mr-2" />
                    Générer
                  </Button>
                </Link>
                <Button variant="outline" size="sm" className="border-slate-600 hover:bg-slate-700">
                  <Zap className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAgents.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Aucun agent trouvé</h3>
          <p className="text-slate-400">
            Essayez de modifier vos critères de recherche
          </p>
        </div>
      )}
    </div>
  );
}