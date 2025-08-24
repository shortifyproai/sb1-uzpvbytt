import { Button } from '@/components/ui/button';
import { getTranslations } from '@/lib/translations';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

interface CTASectionProps {
  locale: string;
}

export function CTASection({ locale }: CTASectionProps) {
  const t = getTranslations(locale);

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <div className="relative bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl p-12 md:p-16 text-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/50 to-slate-800/50 rounded-3xl" />
          
          <div className="relative z-10">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
              {t.cta.title}
            </h2>
            
            <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-8">
              {t.cta.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href={`/${locale}/signup`}>
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
                  {t.cta.button}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href={`/${locale}/pricing`}>
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-slate-600 hover:bg-slate-800">
                  {t.cta.pricing}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}