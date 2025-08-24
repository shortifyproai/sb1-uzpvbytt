'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { getTranslations } from '@/lib/translations';
import Link from 'next/link';
import { Check, Zap, Crown, Rocket } from 'lucide-react';

interface PricingSectionProps {
  locale: string;
}

export function PricingSection({ locale }: PricingSectionProps) {
  const t = getTranslations(locale);
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: t.pricing.plans.starter.name,
      description: t.pricing.plans.starter.description,
      monthlyPrice: 29,
      annualPrice: 290,
      icon: Zap,
      color: 'text-accent',
      bgColor: 'bg-accent/20',
      popular: false,
      features: [
        t.pricing.plans.starter.features.credits,
        t.pricing.plans.starter.features.agents,
        t.pricing.plans.starter.features.templates,
        t.pricing.plans.starter.features.support,
      ],
    },
    {
      name: t.pricing.plans.pro.name,
      description: t.pricing.plans.pro.description,
      monthlyPrice: 79,
      annualPrice: 790,
      icon: Crown,
      color: 'text-primary',
      bgColor: 'bg-primary/20',
      popular: true,
      features: [
        t.pricing.plans.pro.features.credits,
        t.pricing.plans.pro.features.agents,
        t.pricing.plans.pro.features.templates,
        t.pricing.plans.pro.features.scheduling,
        t.pricing.plans.pro.features.analytics,
        t.pricing.plans.pro.features.priority,
      ],
    },
    {
      name: t.pricing.plans.max.name,
      description: t.pricing.plans.max.description,
      monthlyPrice: 149,
      annualPrice: 1490,
      icon: Rocket,
      color: 'text-accent',
      bgColor: 'bg-accent/20',
      popular: false,
      features: [
        t.pricing.plans.max.features.credits,
        t.pricing.plans.max.features.everything,
        t.pricing.plans.max.features.white_label,
        t.pricing.plans.max.features.api,
        t.pricing.plans.max.features.dedicated,
      ],
    },
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
            {t.pricing.title}
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-8">
            {t.pricing.subtitle}
          </p>

          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm ${!isAnnual ? 'text-white' : 'text-slate-400'}`}>
              {t.pricing.monthly}
            </span>
            <Switch
              checked={isAnnual}
              onCheckedChange={setIsAnnual}
              className="data-[state=checked]:bg-primary"
            />
            <span className={`text-sm ${isAnnual ? 'text-white' : 'text-slate-400'}`}>
              {t.pricing.annual}
            </span>
            <Badge className="bg-primary/20 text-primary">
              {t.pricing.save} 17%
            </Badge>
          </div>
        </div>

        {/* Trial Banner */}
        <div className="max-w-4xl mx-auto mb-12">
          <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
            <CardContent className="p-6 text-center">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {t.pricing.trial.title}
                  </h3>
                  <p className="text-slate-300">
                    {t.pricing.trial.description}
                  </p>
                </div>
                <Link href={`/${locale}/signup`}>
                  <Button size="lg" className="bg-primary hover:bg-primary/90">
                    {t.pricing.trial.button}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative bg-slate-800 border-slate-700 hover:bg-slate-700 transition-all duration-200 ${
                plan.popular ? 'ring-2 ring-primary' : ''
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-primary text-white">
                  {t.pricing.popular}
                </Badge>
              )}
              
              <CardHeader className="text-center">
                <div className={`w-12 h-12 ${plan.bgColor} rounded-lg flex items-center justify-center mx-auto mb-4`}>
                  <plan.icon className={`h-6 w-6 ${plan.color}`} />
                </div>
                <CardTitle className="text-white text-xl">{plan.name}</CardTitle>
                <CardDescription className="text-slate-400">
                  {plan.description}
                </CardDescription>
                <div className="py-4">
                  <div className="text-4xl font-bold text-white">
                    €{isAnnual ? Math.round(plan.annualPrice / 12) : plan.monthlyPrice}
                  </div>
                  <div className="text-slate-400 text-sm">
                    {t.pricing.perMonth}
                    {isAnnual && (
                      <span className="block text-xs">
                        {t.pricing.billedAnnually}
                      </span>
                    )}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <Check className="h-4 w-4 text-primary flex-shrink-0" />
                      <span className="text-slate-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link href={`/${locale}/signup`} className="block">
                  <Button 
                    className={`w-full ${
                      plan.popular 
                        ? 'bg-primary hover:bg-primary/90' 
                        : 'bg-slate-700 hover:bg-slate-600'
                    }`}
                  >
                    {t.pricing.getStarted}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-slate-400 mb-4">
            {t.pricing.needMore}
          </p>
          <Button variant="outline" className="border-slate-600 hover:bg-slate-800">
            {t.pricing.contact}
          </Button>
        </div>
      </div>
    </section>
  );
}