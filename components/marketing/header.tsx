'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { getTranslations } from '@/lib/translations';
import { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';

interface HeaderProps {
  locale: string;
}

export function Header({ locale }: HeaderProps) {
  const t = getTranslations(locale);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-slate-900/95 backdrop-blur border-b border-slate-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href={`/${locale}`} className="flex items-center space-x-2">
            <Image src="/SHORTIFYPRO_logo_transparent_1600.png" alt="ShortifyPro.ai" width={180} height={40} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              href={`/${locale}/pricing`}
              className="text-slate-300 hover:text-white transition-colors"
            >
              {t.nav.pricing}
            </Link>
            <Link 
              href={`/${locale}/faq`}
              className="text-slate-300 hover:text-white transition-colors"
            >
              {t.nav.faq}
            </Link>
            <Link 
              href={`/${locale}/affiliate`}
              className="text-slate-300 hover:text-white transition-colors"
            >
              {t.nav.affiliate}
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-slate-400" />
              <Link 
                href="/fr" 
                className={`text-sm ${locale === 'fr' ? 'text-primary' : 'text-slate-400 hover:text-white'}`}
              >
                FR
              </Link>
              <span className="text-slate-600">|</span>
              <Link 
                href="/en" 
                className={`text-sm ${locale === 'en' ? 'text-primary' : 'text-slate-400 hover:text-white'}`}
              >
                EN
              </Link>
            </div>
            <Link href={`/${locale}/login`}>
              <Button variant="ghost" className="text-slate-300 hover:text-white">
                {t.nav.login}
              </Button>
            </Link>
            <Link href={`/${locale}/signup`}>
              <Button className="bg-primary hover:bg-primary/90">
                {t.nav.signup}
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-slate-300 hover:text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-slate-800 py-4">
            <nav className="flex flex-col space-y-4">
              <Link 
                href={`/${locale}/pricing`}
                className="text-slate-300 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t.nav.pricing}
              </Link>
              <Link 
                href={`/${locale}/faq`}
                className="text-slate-300 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t.nav.faq}
              </Link>
              <Link 
                href={`/${locale}/affiliate`}
                className="text-slate-300 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t.nav.affiliate}
              </Link>
              <div className="flex items-center gap-4 pt-2">
                <Link href={`/${locale}/login`}>
                  <Button variant="ghost" className="text-slate-300 hover:text-white">
                    {t.nav.login}
                  </Button>
                </Link>
                <Link href={`/${locale}/signup`}>
                  <Button className="bg-primary hover:bg-primary/90">
                    {t.nav.signup}
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}