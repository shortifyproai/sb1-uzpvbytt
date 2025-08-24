import { Header } from '@/components/marketing/header';
import { Footer } from '@/components/marketing/footer';
import { getTranslations } from '@/lib/translations';

type Props = {
  params: { locale: string };
};

export default function TermsPage({ params }: Props) {
  const t = getTranslations(params.locale);

  return (
    <div className="min-h-screen bg-slate-900">
      <Header locale={params.locale} />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold gradient-text mb-8">
              {t.legal.terms.title}
            </h1>
            <div className="prose prose-invert max-w-none">
              <p className="text-slate-300 text-lg mb-6">
                {t.legal.terms.lastUpdated}: 1er janvier 2025
              </p>
              
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">
                  {t.legal.terms.acceptance.title}
                </h2>
                <p className="text-slate-300 mb-4">
                  {t.legal.terms.acceptance.content}
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">
                  {t.legal.terms.service.title}
                </h2>
                <p className="text-slate-300 mb-4">
                  {t.legal.terms.service.content}
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">
                  {t.legal.terms.payment.title}
                </h2>
                <p className="text-slate-300 mb-4">
                  {t.legal.terms.payment.content}
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">
                  {t.legal.terms.prohibited.title}
                </h2>
                <p className="text-slate-300 mb-4">
                  {t.legal.terms.prohibited.content}
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">
                  {t.legal.terms.liability.title}
                </h2>
                <p className="text-slate-300 mb-4">
                  {t.legal.terms.liability.content}
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer locale={params.locale} />
    </div>
  );
}