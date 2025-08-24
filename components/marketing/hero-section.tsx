import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getTranslations } from '@/lib/translations';
import Link from 'next/link';
import { Play, Sparkles, Zap, TrendingUp } from 'lucide-react';

interface HeroSectionProps {
  locale: string;
}

export function HeroSection({ locale }: HeroSectionProps) {
  const t = getTranslations(locale);

  return (
    <section className="pt-32 pb-20 px-4">
      <div className="container mx-auto text-center">
        <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">
          <Sparkles className="w-4 h-4 mr-2" />
          {t.hero.badge}
        </Badge>
        
        <h1 className="text-5xl md:text-7xl font-bold gradient-text mb-6 leading-tight">
          {t.hero.title}
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto mb-12 leading-relaxed">
          {t.hero.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link href={`/${locale}/signup`}>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
              <Play className="w-5 h-5 mr-2" />
              {t.hero.cta.primary}
            </Button>
          </Link>
          <Link href={`/${locale}/pricing`}>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-slate-600 hover:bg-slate-800">
              {t.hero.cta.secondary}
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-primary" />
            </div>
            <div className="text-3xl font-bold text-white mb-2">25+</div>
            <div className="text-slate-400">{t.hero.stats.agents}</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Play className="w-8 h-8 text-accent" />
            </div>
            <div className="text-3xl font-bold text-white mb-2">10+</div>
            <div className="text-slate-400">{t.hero.stats.templates}</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-primary" />
            </div>
            <div className="text-3xl font-bold text-white mb-2">100K+</div>
            <div className="text-slate-400">{t.hero.stats.videos}</div>
          </div>
        </div>
      </div>
    </section>
  );
}