'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getTranslations } from '@/lib/translations';
import { Loader2, Mail, Lock } from 'lucide-react';

interface LoginFormProps {
  locale: string;
}

export function LoginForm({ locale }: LoginFormProps) {
  const t = getTranslations(locale);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login
    setTimeout(() => {
      setIsLoading(false);
      // Redirect to dashboard in simulator mode
      window.location.href = '/app';
    }, 1500);
  };

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader className="text-center">
        <CardTitle className="text-white">{t.auth.login.title}</CardTitle>
        <CardDescription>{t.auth.login.subtitle}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-slate-300">
              {t.auth.email}
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <Input
                id="email"
                type="email"
                placeholder="votre@email.com"
                className="pl-10 bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                required
                defaultValue="demo@shortifypro.ai"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password" className="text-slate-300">
              {t.auth.password}
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                className="pl-10 bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                required
                defaultValue="demo123"
              />
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full bg-primary hover:bg-primary/90"
            disabled={isLoading}
          >
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {t.auth.login.button}
          </Button>
        </form>

        <div className="mt-6 p-4 bg-slate-700 rounded-lg">
          <p className="text-sm text-slate-300 mb-2">
            <strong>Mode Démo:</strong>
          </p>
          <p className="text-xs text-slate-400">
            Email: demo@shortifypro.ai<br />
            Mot de passe: demo123
          </p>
        </div>
      </CardContent>
    </Card>
  );
}