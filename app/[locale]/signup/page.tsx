import { Header } from '@/components/marketing/header';
import { Footer } from '@/components/marketing/footer';
import { SignupForm } from '@/components/auth/signup-form';
import { getTranslations } from '@/lib/translations';
import Link from 'next/link';

type Props = {
  params: { locale: string };
};

export default function SignupPage({ params }: Props) {
  const t = getTranslations(params.locale);

  return (
    <div className="min-h-screen bg-slate-900">
      <Header locale={params.locale} />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-white mb-2">
                {t.auth.signup.title}
              </h1>
              <p className="text-slate-400">
                {t.auth.signup.subtitle}
              </p>
            </div>
            <SignupForm locale={params.locale} />
            <div className="text-center mt-6">
              <p className="text-slate-400">
                {t.auth.signup.hasAccount}{' '}
                <Link 
                  href={`/${params.locale}/login`}
                  className="text-primary hover:text-primary/80"
                >
                  {t.auth.signup.loginLink}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer locale={params.locale} />
    </div>
  );
}