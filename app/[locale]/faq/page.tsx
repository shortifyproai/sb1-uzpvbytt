import { Header } from '@/components/marketing/header';
import { Footer } from '@/components/marketing/footer';
import { FAQSection } from '@/components/marketing/faq-section';
import { getTranslations } from '@/lib/translations';

type Props = {
  params: { locale: string };
};

export default function FAQPage({ params }: Props) {
  const t = getTranslations(params.locale);

  return (
    <div className="min-h-screen bg-slate-900">
      <Header locale={params.locale} />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold gradient-text mb-6">
              {t.faq.title}
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              {t.faq.subtitle}
            </p>
          </div>
          <FAQSection locale={params.locale} />
        </div>
      </main>
      <Footer locale={params.locale} />
    </div>
  );
}