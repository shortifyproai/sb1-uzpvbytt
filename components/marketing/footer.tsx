import Link from 'next/link';
import Image from 'next/image';
import { getTranslations } from '@/lib/translations';

interface FooterProps {
  locale: string;
}

export function Footer({ locale }: FooterProps) {
  const t = getTranslations(locale);

  return (
    <footer className="border-t border-slate-800 bg-slate-900">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href={`/${locale}`} className="flex items-center space-x-2">
              <Image src="/SHORTIFYPRO_logo_transparent_1600.png" alt="ShortifyPro.ai" width={180} height={40} />
            </Link>
            <p className="text-slate-400 text-sm">
              {t.footer.description}
            </p>
            <p className="text-slate-500 text-sm">
              © 2025 ShortifyPro.ai. {t.footer.rights}
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{t.footer.product}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${locale}/pricing`} className="text-slate-400 hover:text-white transition-colors">
                  {t.nav.pricing}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/faq`} className="text-slate-400 hover:text-white transition-colors">
                  {t.nav.faq}
                </Link>
              </li>
              <li>
                <Link href="/app" className="text-slate-400 hover:text-white transition-colors">
                  {t.footer.dashboard}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{t.footer.company}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${locale}/affiliate`} className="text-slate-400 hover:text-white transition-colors">
                  {t.nav.affiliate}
                </Link>
              </li>
              <li>
                <a href="mailto:contact@shortifypro.ai" className="text-slate-400 hover:text-white transition-colors">
                  {t.footer.contact}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{t.footer.legal}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${locale}/legal/terms`} className="text-slate-400 hover:text-white transition-colors">
                  {t.footer.terms}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/legal/privacy`} className="text-slate-400 hover:text-white transition-colors">
                  {t.footer.privacy}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}