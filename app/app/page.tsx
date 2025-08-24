'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Play, 
  Calendar, 
  Download, 
  TrendingUp, 
  Clock, 
  Video,
  Zap,
  Users,
  CreditCard
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Tableau de bord</h1>
          <p className="text-slate-400 mt-1">Bienvenue sur ShortifyPro.ai</p>
        </div>
        <div className="flex gap-3">
          <Link href="/app/generate">
            <Button className="bg-primary hover:bg-primary/90">
              <Play className="w-4 h-4 mr-2" />
              Créer une vidéo
            </Button>
          </Link>
        </div>
      </div>

      {/* Trial Banner */}
      <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
        <CardContent className="p-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold text-white mb-1">
                Essai gratuit actif
              </h3>
              <p className="text-slate-300">
                Il vous reste 180 crédits • Essai se termine dans 14 jours
              </p>
            </div>
            <Link href="/app/billing">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                Passer à Pro
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-400">
              Crédits restants
            </CardTitle>
            <CreditCard className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">180</div>
            <Progress value={60} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-400">
              Vidéos créées
            </CardTitle>
            <Video className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">12</div>
            <p className="text-xs text-slate-400">+3 cette semaine</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-400">
              Vues totales
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">24.5K</div>
            <p className="text-xs text-slate-400">+12% ce mois</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-400">
              Publications programmées
            </CardTitle>
            <Calendar className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">8</div>
            <p className="text-xs text-slate-400">Prochaine dans 2h</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Videos */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Vidéos récentes</CardTitle>
            <CardDescription>Vos dernières créations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Video className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-white">5 Façons de Gagner de l'Argent</h4>
                  <p className="text-sm text-slate-400">Agent: Money Online • Il y a 2h</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">Terminé</Badge>
                <Button size="sm" variant="ghost">
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                  <Video className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-medium text-white">Crypto News du Jour</h4>
                  <p className="text-sm text-slate-400">Agent: Crypto • Il y a 4h</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-orange-500/20 text-orange-400">En cours</Badge>
                <Button size="sm" variant="ghost">
                  <Clock className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Video className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-white">IA Tools du Moment</h4>
                  <p className="text-sm text-slate-400">Agent: AI Tools • Hier</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">Publié</Badge>
                <Button size="sm" variant="ghost">
                  <TrendingUp className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Actions rapides</CardTitle>
            <CardDescription>Créez du contenu en un clic</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Link href="/app/generate?agent=money-online">
              <Button 
                variant="outline" 
                className="w-full justify-start h-auto p-4 border-slate-600 hover:bg-slate-700"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                    <Zap className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-medium text-white">Argent en ligne</h4>
                    <p className="text-sm text-slate-400">Vidéo sur les revenus passifs</p>
                  </div>
                </div>
              </Button>
            </Link>

            <Link href="/app/generate?agent=ai-tools">
              <Button 
                variant="outline" 
                className="w-full justify-start h-auto p-4 border-slate-600 hover:bg-slate-700"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-accent" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-medium text-white">Outils IA</h4>
                    <p className="text-sm text-slate-400">Top des outils IA du moment</p>
                  </div>
                </div>
              </Button>
            </Link>

            <Link href="/app/generate?agent=crypto">
              <Button 
                variant="outline" 
                className="w-full justify-start h-auto p-4 border-slate-600 hover:bg-slate-700"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-medium text-white">Crypto actualités</h4>
                    <p className="text-sm text-slate-400">News et analyse crypto</p>
                  </div>
                </div>
              </Button>
            </Link>

            <Link href="/app/agents">
              <Button className="w-full bg-primary hover:bg-primary/90">
                Voir tous les agents
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}