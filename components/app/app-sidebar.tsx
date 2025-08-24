'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  BarChart3,
  Calendar,
  CreditCard,
  FileText,
  Home,
  Library,
  Settings,
  Users,
  Video,
  Wand2,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Zap,
} from 'lucide-react';

interface AppSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function AppSidebar({ isOpen, onToggle }: AppSidebarProps) {
  const pathname = usePathname();

  const navigation = [
    { name: 'Tableau de bord', href: '/app', icon: Home },
    { name: 'Générer', href: '/app/generate', icon: Video },
    { name: 'Agents IA', href: '/app/agents', icon: Users, badge: '25' },
    { name: 'Modèles', href: '/app/templates', icon: Wand2, badge: '10+' },
    { name: 'Planification', href: '/app/schedule', icon: Calendar },
    { name: 'Bibliothèque', href: '/app/library', icon: Library },
    { name: 'Analytiques', href: '/app/analytics', icon: BarChart3 },
    { name: 'Crédits', href: '/app/credits', icon: Zap },
    { name: 'Facturation', href: '/app/billing', icon: CreditCard },
    { name: 'Affiliés', href: '/app/affiliates', icon: FileText },
    { name: 'Paramètres', href: '/app/settings', icon: Settings },
  ];

  return (
    <div
      className={cn(
        'fixed left-0 top-0 z-50 h-full bg-slate-900 border-r border-slate-800 transition-all duration-200',
        isOpen ? 'w-64' : 'w-16'
      )}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between p-4 border-b border-slate-800">
          {isOpen && (
            <Link href="/" className="flex items-center space-x-2">
              <Image src="/SHORTIFYPRO_logo_transparent_1600.png" alt="ShortifyPro.ai" width={150} height={32} />
            </Link>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className="text-slate-400 hover:text-white"
          >
            {isOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </Button>
        </div>

        <nav className="flex-1 px-2 py-4 space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.name} href={item.href}>
                <Button
                  variant="ghost"
                  className={cn(
                    'w-full justify-start text-slate-300 hover:text-white hover:bg-slate-800',
                    isActive && 'bg-red-500/20 text-red-400 border-r-2 border-red-500',
                    !isOpen && 'justify-center px-2'
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  {isOpen && (
                    <>
                      <span className="ml-3">{item.name}</span>
                      {item.badge && (
                        <Badge variant="secondary" className="ml-auto">
                          {item.badge}
                        </Badge>
                      )}
                    </>
                  )}
                </Button>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <Button
            variant="ghost"
            className={cn(
              'w-full justify-start text-slate-400 hover:text-white hover:bg-slate-800',
              !isOpen && 'justify-center px-2'
            )}
          >
            <LogOut className="h-5 w-5" />
            {isOpen && <span className="ml-3">Déconnexion</span>}
          </Button>
        </div>
      </div>
    </div>
  );
}