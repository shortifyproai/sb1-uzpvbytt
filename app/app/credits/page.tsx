'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Zap, 
  Plus, 
  History, 
  CreditCard,
  ArrowUp,
  ArrowDown,
  Video,
  Volume2,
  Image,
  Type
} from 'lucide-react';

const creditHistory = [
  {
    id: '1',
    type: 'usage',
    description: 'Génération vidéo "5 Façons de Gagner"',
    amount: -22,
    date: '2025-01-10 14:30',
    breakdown: { script: 3, voice: 4, visuals: 8, captions: 2, export: 5 }
  },
  {
    id: '2',
    type: 'purchase',
    description: 'Recharge mensuelle - Plan Pro',
    amount: +2000,
    date: '2025-01-01 00:00',
  },
  {
    id: '3',
    type: 'usage',
    description: 'Génération vidéo "Top Outils IA"',
    amount: -20,
    date: '2025-01-09 16:15',
    breakdown: { script: 3, voice: 3, visuals: 8, captions: 2, export: 4 }
  },
];

export default function CreditsPage() {
  const currentCredits = 1758;
  const monthlyAllowance = 2000;
  const usedThisMonth = monthlyAllowance - currentCredits;
  const usagePercentage = (usedThisMonth / monthlyAllowance) * 100;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Crédits</h1>
          <p className="text-slate-400 mt-1">Gérez votre consommation de crédits</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          Acheter des crédits
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              Crédits restants
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white mb-2">{currentCredits.toLocaleString()}</div>
            <Progress value={100 - usagePercentage} className="mb-2" />
            <p className="text-sm text-slate-400">
              {usedThisMonth} utilisés sur {monthlyAllowance.toLocaleString()} ce mois
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Video className="w-5 h-5 text-accent" />
              Vidéos possibles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white mb-2">~{Math.floor(currentCredits / 22)}</div>
            <p className="text-sm text-slate-400">
              Avec vos crédits actuels (22 crédits/vidéo en moyenne)
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-green-500" />
              Plan actuel
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold text-white mb-2">Pro</div>
            <p className="text-sm text-slate-400 mb-2">
              2000 crédits/mois
            </p>
            <Badge className="bg-green-500/20 text-green-400">
              Renouvellement le 1er février
            </Badge>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <History className="w-5 h-5" />
            Historique des crédits
          </CardTitle>
          <CardDescription>
            Vos dernières transactions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {creditHistory.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    transaction.type === 'usage' ? 'bg-red-500/20' : 'bg-green-500/20'
                  }`}>
                    {transaction.type === 'usage' ? (
                      <ArrowDown className="w-5 h-5 text-red-400" />
                    ) : (
                      <ArrowUp className="w-5 h-5 text-green-400" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-medium text-white">{transaction.description}</h4>
                    <p className="text-sm text-slate-400">{transaction.date}</p>
                    {transaction.breakdown && (
                      <div className="flex gap-2 mt-1">
                        <Badge variant="outline" className="text-xs border-slate-600">
                          <Type className="w-3 h-3 mr-1" />
                          {transaction.breakdown.script}
                        </Badge>
                        <Badge variant="outline" className="text-xs border-slate-600">
                          <Volume2 className="w-3 h-3 mr-1" />
                          {transaction.breakdown.voice}
                        </Badge>
                        <Badge variant="outline" className="text-xs border-slate-600">
                          <Image className="w-3 h-3 mr-1" />
                          {transaction.breakdown.visuals}
                        </Badge>
                      </div>
                    )}
                  </div>
                </div>
                <div className={`text-lg font-semibold ${
                  transaction.amount > 0 ? 'text-green-400' : 'text-red-400'
                }`}>
                  {transaction.amount > 0 ? '+' : ''}{transaction.amount}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}