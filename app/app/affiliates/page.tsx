'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  Copy, 
  Share2,
  Calendar,
  Eye,
  MousePointer
} from 'lucide-react';

const stats = [
  {
    title: 'Commissions totales',
    value: '1,247€',
    change: '+23%',
    icon: DollarSign,
    color: 'text-green-500',
  },
  {
    title: 'Référrals actifs',
    value: '42',
    change: '+8',
    icon: Users,
    color: 'text-blue-500',
  },
  {
    title: 'Taux de conversion',
    value: '3.2%',
    change: '+0.5%',
    icon: TrendingUp,
    color: 'text-purple-500',
  },
  {
    title: 'Clics ce mois',
    value: '1,856',
    change: '+12%',
    icon: MousePointer,
    color: 'text-orange-500',
  },
];

const referrals = [
  {
    id: '1',
    email: 'user1@example.com',
    plan: 'Pro',
    commission: '23.70€',
    date: '2025-01-10',
    status: 'active',
  },
  {
    id: '2',
    email: 'user2@example.com',
    plan: 'Starter',
    commission: '8.70€',
    date: '2025-01-08',
    status: 'active',
  },
  {
    id: '3',
    email: 'user3@example.com',
    plan: 'Max',
    commission: '44.70€',
    date: '2025-01-05',
    status: 'pending',
  },
];

export default function AffiliatesPage() {
  const affiliateLink = 'https://shortifypro.ai/ref/ABC123';

  const copyToClipboard = () => {
    navigator.clipboard.writeText(affiliateLink);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Programme d'affiliation</h1>
        <p className="text-slate-400 mt-1">Gagnez 30% de commission sur chaque vente</p>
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

      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Share2 className="w-5 h-5" />
            Votre lien d'affiliation
          </CardTitle>
          <CardDescription>
            Partagez ce lien pour gagner des commissions
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={affiliateLink}
              readOnly
              className="bg-slate-700 border-slate-600 text-white"
            />
            <Button onClick={copyToClipboard} className="bg-primary hover:bg-primary/90">
              <Copy className="w-4 h-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-slate-700 rounded-lg">
              <div className="text-2xl font-bold text-white">30%</div>
              <div className="text-sm text-slate-400">Commission</div>
            </div>
            <div className="p-4 bg-slate-700 rounded-lg">
              <div className="text-2xl font-bold text-white">60 jours</div>
              <div className="text-sm text-slate-400">Durée cookie</div>
            </div>
            <div className="p-4 bg-slate-700 rounded-lg">
              <div className="text-2xl font-bold text-white">50€</div>
              <div className="text-sm text-slate-400">Paiement min.</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Users className="w-5 h-5" />
            Vos référrals
          </CardTitle>
          <CardDescription>
            Utilisateurs que vous avez référés
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {referrals.map((referral) => (
              <div key={referral.id} className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                <div>
                  <h4 className="font-medium text-white">{referral.email}</h4>
                  <div className="flex items-center gap-4 text-sm text-slate-400 mt-1">
                    <span>Plan {referral.plan}</span>
                    <span>{referral.date}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-white">{referral.commission}</div>
                  <Badge 
                    variant={referral.status === 'active' ? 'secondary' : 'outline'}
                    className={referral.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-orange-500/20 text-orange-400'}
                  >
                    {referral.status === 'active' ? 'Actif' : 'En attente'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}