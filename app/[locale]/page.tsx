import { HeroSection } from '@/components/marketing/hero-section';
import { FeaturesSection } from '@/components/marketing/features-section';
import { PricingSection } from '@/components/marketing/pricing-section';
import { FAQSection } from '@/components/marketing/faq-section';
import { CTASection } from '@/components/marketing/cta-section';
import { Header } from '@/components/marketing/header';
import { Footer } from '@/components/marketing/footer';

type Props = {
  params: { locale: string };
};

export default function HomePage({ params }: Props) {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header locale={params.locale} />
      <main>
        <HeroSection locale={params.locale} />
        <FeaturesSection locale={params.locale} />
        <PricingSection locale={params.locale} />
        <FAQSection locale={params.locale} />
        <CTASection locale={params.locale} />
      </main>
      <Footer locale={params.locale} />
    </div>
  );
}