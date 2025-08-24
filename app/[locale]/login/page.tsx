import { Header } from '@/components/marketing/header';
import { Footer } from '@/components/marketing/footer';
import { LoginForm } from '@/components/auth/login-form';
import { getTranslations } from '@/lib/translations';
import Link from 'next/link';

type Props = {
  params: { locale: string };
};

export default function LoginPage({ params }: Props) {
  const t = getTranslations(params.locale);

  return (
    <div className="min-h-screen bg-slate-900">
      <Header locale={params.locale} />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-white mb-2">
                {t.auth.login.title}
              </h1>
              <p className="text-slate-400">
                {t.auth.login.subtitle}
              </p>
            </div>
            <LoginForm locale={params.locale} />
            <div className="text-center mt-6">
              <p className="text-slate-400">
                {t.auth.login.noAccount}{' '}
                <Link 
                  href={`/${params.locale}/signup`}
                  className="text-primary hover:text-primary/80"
                >
                  {t.auth.login.signupLink}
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