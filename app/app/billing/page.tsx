'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  CreditCard, 
  Calendar, 
  Download, 
  Crown,
  Zap,
  Check,
  ArrowRight
} from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: 29,
    credits: 500,
    features: ['500 crédits/mois', '10 agents IA', '5 modèles', 'Support email'],
    current: false,
  },
  {
    name: 'Pro',
    price: 79,
    credits: 2000,
    features: ['2000 crédits/mois', '25 agents IA', 'Tous les modèles', 'Support prioritaire'],
    current: true,
  },
  {
    name: 'Max',
    price: 149,
    credits: 5000,
    features: ['5000 crédits/mois', 'Tout inclus', 'Marque blanche', 'Manager dédié'],
    current: false,
  },
];

const invoices = [
  {
    id: 'INV-2025-001',
    date: '2025-01-01',
    amount: 79,
    status: 'paid',
    plan: 'Pro',
  },
  {
    id: 'INV-2024-012',
    date: '2024-12-01',
    amount: 79,
    status: 'paid',
    plan: 'Pro',
  },
  {
    id: 'INV-2024-011',
    date: '2024-11-01',
    amount: 29,
    status: 'paid',
    plan: 'Starter',
  },
];

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Facturation</h1>
        <p className="text-slate-400 mt-1">Gérez votre abonnement et vos factures</p>
      </div>

      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Crown className="w-5 h-5 text-primary" />
            Abonnement actuel
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-white">Plan Pro</h3>
              <p className="text-slate-400">79€/mois • 2000 crédits</p>
              <div className="flex items-center gap-2 mt-2">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-400">Renouvellement le 1er février 2025</span>
              </div>
            </div>
            <div className="text-right">
              <Badge className="bg-green-500/20 text-green-400 mb-2">
                Actif
              </Badge>
              <div className="space-x-2">
                <Button variant="outline" className="border-slate-600">
                  Modifier
                </Button>
                <Button variant="outline" className="border-slate-600 text-red-400">
                  Annuler
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-xl font-bold text-white mb-4">Changer de plan</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <Card key={plan.name} className={`bg-slate-800 border-slate-700 ${plan.current ? 'ring-2 ring-primary' : ''}`}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-white">{plan.name}</CardTitle>
                    <div className="text-2xl font-bold text-white mt-2">
                      {plan.price}€<span className="text-sm text-slate-400">/mois</span>
                    </div>
                  </div>
                  {plan.current && (
                    <Badge className="bg-primary/20 text-primary">
                      Actuel
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" />
                      <span className="text-slate-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                <Button 
                  className={`w-full ${plan.current ? 'bg-slate-600 cursor-not-allowed' : 'bg-primary hover:bg-primary/90'}`}
                  disabled={plan.current}
                >
                  {plan.current ? 'Plan actuel' : 'Choisir ce plan'}
                  {!plan.current && <ArrowRight className="w-4 h-4 ml-2" />}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <CreditCard className="w-5 h-5" />
            Historique des factures
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {invoices.map((invoice) => (
              <div key={invoice.id} className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                <div>
                  <h4 className="font-medium text-white">{invoice.id}</h4>
                  <p className="text-sm text-slate-400">
                    Plan {invoice.plan} • {invoice.date}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="font-semibold text-white">{invoice.amount}€</div>
                    <Badge className="bg-green-500/20 text-green-400">
                      Payé
                    </Badge>
                  </div>
                  <Button variant="outline" size="sm" className="border-slate-600">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}