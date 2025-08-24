'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Zap, 
  Users, 
  TrendingUp,
  Brain,
  DollarSign,
  Gamepad2,
  BookOpen,
  Heart,
  Car,
  Home,
  PawPrint,
  Trophy,
  Sparkles,
  Globe,
  Rocket
} from 'lucide-react';
import { useRouter } from 'next/navigation';

const agents = [
  { id: 'money-online', name: 'Argent en Ligne', icon: DollarSign, color: 'text-green-500', description: 'Revenus passifs et entrepreneuriat' },
  { id: 'ai-tools', name: 'Outils IA', icon: Brain, color: 'text-purple-500', description: 'Derniers outils d\'intelligence artificielle' },
  { id: 'crypto', name: 'Crypto Actualités', icon: TrendingUp, color: 'text-orange-500', description: 'Actualités crypto (sans conseils financiers)' },
  { id: 'affiliate-marketing', name: 'Marketing d\'Affiliation', icon: Users, color: 'text-red-500', description: 'Stratégies d\'affiliation éthiques' },
  { id: 'ecommerce', name: 'E-commerce', icon: Globe, color: 'text-blue-500', description: 'Conseils boutique en ligne' },
  { id: 'youtube-faceless', name: 'YouTube Faceless', icon: Gamepad2, color: 'text-pink-500', description: 'Chaînes sans montrer son visage' },
  { id: 'freelance', name: 'Freelancing', icon: Rocket, color: 'text-indigo-500', description: 'Développer son activité freelance' },
  { id: 'history', name: 'Histoire', icon: BookOpen, color: 'text-amber-600', description: 'Événements historiques fascinants' },
  { id: 'beauty', name: 'Beauté', icon: Heart, color: 'text-pink-400', description: 'Conseils beauté et soins' },
  { id: 'automotive', name: 'Automobile', icon: Car, color: 'text-gray-500', description: 'Actualités et conseils auto' },
  { id: 'real-estate', name: 'Immobilier', icon: Home, color: 'text-green-600', description: 'Conseils immobiliers' },
  { id: 'pets', name: 'Animaux', icon: PawPrint, color: 'text-orange-400', description: 'Soins pour animaux de compagnie' },
  { id: 'sports', name: 'Sport', icon: Trophy, color: 'text-red-600', description: 'Actualités sportives et fitness' },
  { id: 'motivation', name: 'Motivation', icon: Sparkles, color: 'text-yellow-500', description: 'Citations et conseils motivationnels' },
];

const socialPlatforms = [
  { id: 'tiktok', name: 'TikTok', color: 'bg-black', connected: false },
  { id: 'instagram', name: 'Instagram', color: 'bg-gradient-to-r from-purple-500 to-pink-500', connected: false },
  { id: 'youtube', name: 'YouTube', color: 'bg-red-600', connected: false },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selectedAgents, setSelectedAgents] = useState<string[]>([]);
  const [connectedPlatforms, setConnectedPlatforms] = useState<string[]>([]);

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  const handleAgentToggle = (agentId: string) => {
    setSelectedAgents(prev => 
      prev.includes(agentId) 
        ? prev.filter(id => id !== agentId)
        : [...prev, agentId]
    );
  };

  const handlePlatformConnect = (platformId: string) => {
    // Simulate OAuth connection
    setConnectedPlatforms(prev => 
      prev.includes(platformId) 
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    );
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      // Complete onboarding
      router.push('/app');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return selectedAgents.length > 0;
      case 2:
        return true; // Optional step
      case 3:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Bienvenue sur ShortifyPro.ai
          </h1>
          <p className="text-slate-400">
            Configurons votre compte en quelques étapes
          </p>
          <div className="mt-6">
            <Progress value={progress} className="w-full max-w-md mx-auto" />
            <p className="text-sm text-slate-500 mt-2">
              Étape {step} sur {totalSteps}
            </p>
          </div>
        </div>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="text-center">
            <CardTitle className="text-white">
              {step === 1 && 'Choisissez vos agents IA'}
              {step === 2 && 'Connectez vos réseaux sociaux'}
              {step === 3 && 'Tout est prêt !'}
            </CardTitle>
            <CardDescription>
              {step === 1 && 'Sélectionnez les niches qui vous intéressent (minimum 1)'}
              {step === 2 && 'Connectez vos comptes pour publier automatiquement (optionnel)'}
              {step === 3 && 'Votre compte est configuré, commencez à créer !'}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {step === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {agents.map((agent) => (
                  <div
                    key={agent.id}
                    className={`p-4 rounded-lg border cursor-pointer transition-all ${
                      selectedAgents.includes(agent.id)
                        ? 'border-primary bg-primary/10'
                        : 'border-slate-600 hover:border-slate-500'
                    }`}
                    onClick={() => handleAgentToggle(agent.id)}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center`}>
                        <agent.icon className={`w-4 h-4 ${agent.color}`} />
                      </div>
                      <h3 className="font-medium text-white">{agent.name}</h3>
                      {selectedAgents.includes(agent.id) && (
                        <Check className="w-4 h-4 text-primary ml-auto" />
                      )}
                    </div>
                    <p className="text-sm text-slate-400">{agent.description}</p>
                  </div>
                ))}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="text-center mb-6">
                  <p className="text-slate-300 mb-2">
                    Connectez vos comptes pour publier automatiquement vos vidéos
                  </p>
                  <p className="text-sm text-slate-500">
                    Vous pourrez toujours les connecter plus tard dans les paramètres
                  </p>
                </div>
                
                <div className="grid gap-4 max-w-md mx-auto">
                  {socialPlatforms.map((platform) => (
                    <div
                      key={platform.id}
                      className="flex items-center justify-between p-4 bg-slate-700 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg ${platform.color} flex items-center justify-center`}>
                          <span className="text-white font-bold text-sm">
                            {platform.name.charAt(0)}
                          </span>
                        </div>
                        <span className="text-white font-medium">{platform.name}</span>
                      </div>
                      
                      <Button
                        variant={connectedPlatforms.includes(platform.id) ? "secondary" : "outline"}
                        size="sm"
                        onClick={() => handlePlatformConnect(platform.id)}
                        className={connectedPlatforms.includes(platform.id) ? "bg-green-600 hover:bg-green-700" : ""}
                      >
                        {connectedPlatforms.includes(platform.id) ? (
                          <>
                            <Check className="w-4 h-4 mr-2" />
                            Connecté
                          </>
                        ) : (
                          'Connecter'
                        )}
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="text-center space-y-6">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-8 h-8 text-primary" />
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    Félicitations ! 🎉
                  </h3>
                  <p className="text-slate-300 mb-4">
                    Votre compte est maintenant configuré
                  </p>
                </div>

                <div className="bg-slate-700 rounded-lg p-6">
                  <h4 className="font-semibold text-white mb-4">Récapitulatif :</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Agents sélectionnés :</span>
                      <span className="text-white">{selectedAgents.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Plateformes connectées :</span>
                      <span className="text-white">{connectedPlatforms.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Crédits d'essai :</span>
                      <Badge variant="secondary" className="bg-primary/20 text-primary">
                        200 crédits
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between pt-6">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={step === 1}
                className="border-slate-600"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Précédent
              </Button>

              <Button
                onClick={handleNext}
                disabled={!canProceed()}
                className="bg-primary hover:bg-primary/90"
              >
                {step === totalSteps ? 'Commencer' : 'Suivant'}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}