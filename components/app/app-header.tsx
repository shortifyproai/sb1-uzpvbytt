'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bell, Search, User } from 'lucide-react';
import { Input } from '@/components/ui/input';

export function AppHeader() {
  return (
    <header className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6">
      <div className="flex items-center flex-1 max-w-md">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
          <Input
            placeholder="Rechercher des agents, modèles..."
            className="pl-10 bg-slate-800 border-slate-700 text-white placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1 bg-slate-800 rounded-lg">
          <span className="text-sm text-slate-300">Crédits:</span>
          <Badge variant="secondary" className="bg-red-500/20 text-red-400">
            180
          </Badge>
        </div>
        
        <Button variant="ghost" size="sm" className="relative text-slate-400 hover:text-white">
          <Bell className="h-5 w-5" />
          <Badge 
            variant="destructive" 
            className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-xs"
          >
            3
          </Badge>
        </Button>

        <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
          <User className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}