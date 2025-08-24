import { notFound } from 'next/navigation';
import { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  params: { locale: string };
};

export function generateStaticParams() {
  return [{ locale: 'fr' }, { locale: 'en' }];
}

export default function LocaleLayout({ children, params }: Props) {
  if (!['fr', 'en'].includes(params.locale)) {
    notFound();
  }

  return <div className="min-h-screen bg-slate-900">{children}</div>;
}