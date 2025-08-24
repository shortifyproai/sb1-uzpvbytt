'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { 
  Play,
  Wand2,
  Download,
  Share2,
  Calendar,
  Settings,
  Zap,
  Clock,
  Video,
  Volume2,
  Image,
  Type,
  Sparkles,
  ArrowRight,
  CheckCircle,
  Loader2
} from 'lucide-react';

const agents = [
  { id: 'money-online', name: 'Argent en Ligne', color: 'text-green-500' },
  { id: 'ai-tools', name: 'Outils IA', color: 'text-purple-500' },
  { id: 'crypto', name: 'Crypto Actualités', color: 'text-orange-500' },
  { id: 'affiliate-marketing', name: 'Marketing d\'Affiliation', color: 'text-red-500' },
  { id: 'ecommerce', name: 'E-commerce', color: 'text-blue-500' },
];

const templates = [
  { id: 'faceless-broll', name: 'B-roll + Sous-titres', description: 'Vidéo avec b-roll et sous-titres stylisés' },
  { id: 'animated-slides', name: 'Slides Animées', description: 'Présentation avec slides et animations' },
  { id: 'checklist', name: 'Liste à Cocher', description: 'Format liste avec éléments qui s\'affichent' },
  { id: 'listicle', name: 'Top Liste', description: 'Format top liste avec compteur' },
];

const generationSteps = [
  { id: 'script', name: 'Script', icon: Type, cost: 3 },
  { id: 'voice', name: 'Voix', icon: Volume2, cost: 4 },
  { id: 'visuals', name: 'Visuels', icon: Image, cost: 8 },
  { id: 'captions', name: 'Sous-titres', icon: Type, cost: 2 },
  { id: 'export', name: 'Export', icon: Video, cost: 5 },
];

export default function GeneratePage() {
  const searchParams = useSearchParams();
  const preselectedAgent = searchParams.get('agent');
  const { toast } = useToast();
  
  const [selectedAgent, setSelectedAgent] = useState(preselectedAgent || '');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [generatedVideo, setGeneratedVideo] = useState<any>(null);
  const [creditsUsed, setCreditsUsed] = useState(0);

  const totalCost = generationSteps.reduce((sum, step) => sum + step.cost, 0);

  const handleGenerate = async () => {
    if (!selectedAgent || !selectedTemplate || !prompt.trim()) return;

    setIsGenerating(true);
    setCurrentStep(0);
    setCompletedSteps([]);
    setGeneratedVideo(null);
    setCreditsUsed(0);

    try {
      // Show progress for each step
      for (let i = 0; i < generationSteps.length; i++) {
        setCurrentStep(i);
        await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));
        setCompletedSteps(prev => [...prev, generationSteps[i].id]);
      }

      // Call the real generation API
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          agent: selectedAgent,
          template: selectedTemplate,
          language: 'fr',
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate video');
      }

      const result = await response.json();
      console.log('📊 Generation result:', result);
      
      if (result.success) {
        setGeneratedVideo(result.video);
        setCreditsUsed(result.credits_used);
        console.log('✅ Video set in state:', result.video);
        toast({
          title: "Vidéo générée avec succès !",
          description: `${result.credits_used} crédits utilisés`,
        });
      } else {
        console.error('❌ Generation failed:', result);
        throw new Error(result.error || result.details || 'Generation failed');
      }

    } catch (error) {
      console.error('❌ Generation error:', error);
      toast({
        title: "Erreur de génération",
        description: error instanceof Error ? error.message : "Une erreur est survenue lors de la génération. Réessayez.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = async () => {
    if (!generatedVideo?.id) return;

    try {
      console.log('📥 Attempting download for video:', generatedVideo.id);
      const response = await fetch(`/api/videos/${generatedVideo.id}.mp4`);
      
      if (response.status === 404) {
        const errorData = await response.json();
        console.log('⚠️ Download not available:', errorData);
        toast({
          title: "Téléchargement non disponible",
          description: errorData.message || "Le téléchargement n'est disponible qu'avec les vraies clés API.",
        });
        return;
      }
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${generatedVideo.id}.mp4`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast({
        title: "Téléchargement démarré",
        description: "Votre vidéo est en cours de téléchargement.",
      });
    } catch (error) {
      console.error('❌ Download error:', error);
      toast({
        title: "Erreur de téléchargement",
        description: "Impossible de télécharger la vidéo.",
        variant: "destructive",
      });
    }
  };
  const progress = isGenerating ? ((completedSteps.length / generationSteps.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Générer une vidéo</h1>
          <p className="text-slate-400 mt-1">Créez du contenu viral en quelques clics</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-slate-800 rounded-lg">
          <Zap className="w-4 h-4 text-primary" />
          <span className="text-sm text-slate-300">Coût: {totalCost} crédits</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Configuration */}
        <div className="space-y-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Configuration
              </CardTitle>
              <CardDescription>
                Choisissez votre agent et modèle
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-300 mb-2 block">
                  Agent IA
                </label>
                <Select value={selectedAgent} onValueChange={setSelectedAgent}>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue placeholder="Sélectionnez un agent" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    {agents.map((agent) => (
                      <SelectItem key={agent.id} value={agent.id} className="text-white">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${agent.color.replace('text-', 'bg-')}`} />
                          {agent.name}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-300 mb-2 block">
                  Modèle
                </label>
                <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue placeholder="Sélectionnez un modèle" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    {templates.map((template) => (
                      <SelectItem key={template.id} value={template.id} className="text-white">
                        <div>
                          <div className="font-medium">{template.name}</div>
                          <div className="text-xs text-slate-400">{template.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Wand2 className="w-5 h-5" />
                Prompt
              </CardTitle>
              <CardDescription>
                Décrivez le contenu que vous souhaitez créer
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Ex: Créez une vidéo sur les 5 meilleures façons de gagner de l'argent en ligne en 2024..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-32 bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
              />
              <div className="flex justify-between items-center mt-4">
                <span className="text-sm text-slate-400">
                  {prompt.length}/500 caractères
                </span>
                <Button
                  onClick={handleGenerate}
                  disabled={!selectedAgent || !selectedTemplate || !prompt.trim() || isGenerating}
                  className="bg-red-500 hover:bg-red-600"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Génération...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      Générer ({totalCost} crédits)
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Preview/Generation */}
        <div className="space-y-6">
          {isGenerating && (
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  Génération en cours
                </CardTitle>
                <CardDescription>
                  Création de votre vidéo...
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Progress value={progress} className="w-full" />
                <div className="space-y-3">
                  {generationSteps.map((step, index) => (
                    <div key={step.id} className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        completedSteps.includes(step.id) 
                          ? 'bg-green-500' 
                          : currentStep === index 
                            ? 'bg-primary' 
                            : 'bg-slate-700'
                      }`}>
                        {completedSteps.includes(step.id) ? (
                          <CheckCircle className="w-4 h-4 text-white" />
                        ) : currentStep === index ? (
                          <Loader2 className="w-4 h-4 text-white animate-spin" />
                        ) : (
                          <step.icon className="w-4 h-4 text-slate-400" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center">
                          <span className={`font-medium ${
                            completedSteps.includes(step.id) || currentStep === index 
                              ? 'text-white' 
                              : 'text-slate-400'
                          }`}>
                            {step.name}
                          </span>
                          <Badge variant="outline" className="border-slate-600 text-slate-400">
                            {step.cost} crédits
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {generatedVideo && (
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Video className="w-5 h-5 text-green-500" />
                  Vidéo générée
                </CardTitle>
                <CardDescription>
                  Votre contenu est prêt !
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <p className="text-green-400 text-sm">
                    ✅ Vidéo générée avec succès ! ID: {generatedVideo.id}
                  </p>
                </div>
                
                <div className="aspect-[9/16] bg-slate-700 rounded-lg overflow-hidden relative">
                  <img 
                    src={generatedVideo.thumbnailUrl} 
                    alt="Aperçu vidéo"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      console.log('❌ Image failed to load:', generatedVideo.thumbnailUrl);
                      e.currentTarget.src = 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400&h=600';
                    }}
                  />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-white">
                      <Play className="w-6 h-6" />
                    </Button>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-black/80 rounded p-2 text-white text-sm">
                      {generatedVideo.title || 'Titre de la vidéo'}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-medium text-white">{generatedVideo.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-slate-400">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {generatedVideo.duration}s
                    </div>
                    <div className="flex items-center gap-1">
                      <Video className="w-4 h-4" />
                      {generatedVideo.resolution}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {generatedVideo.hashtags?.map((tag: string, index: number) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    )) || []}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button 
                    className="flex-1 bg-red-500 hover:bg-red-600"
                    onClick={handleDownload}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Télécharger
                  </Button>
                  <Button variant="outline" className="border-red-500 text-red-400 hover:bg-red-500/10">
                    <Share2 className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" className="border-red-500 text-red-400 hover:bg-red-500/10">
                    <Calendar className="w-4 h-4" />
                  </Button>
                </div>

                {creditsUsed > 0 && (
                  <div className="mt-4 p-3 bg-slate-700 rounded-lg">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-300">Crédits utilisés:</span>
                      <Badge variant="secondary" className="bg-red-500/20 text-red-400">
                        {creditsUsed} crédits
                      </Badge>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {!isGenerating && !generatedVideo && (
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mb-4">
                  <Video className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Prêt à créer ?
                </h3>
                <p className="text-slate-400 text-center">
                  Configurez votre agent et modèle, puis lancez la génération
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}