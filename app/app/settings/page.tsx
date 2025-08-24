'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { 
  User, 
  Bell, 
  Palette, 
  Globe, 
  Shield,
  Trash2,
  Save
} from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Paramètres</h1>
        <p className="text-slate-400 mt-1">Gérez vos préférences et votre compte</p>
      </div>

      <div className="grid gap-6">
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <User className="w-5 h-5" />
              Profil
            </CardTitle>
            <CardDescription>
              Informations de votre compte
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name" className="text-slate-300">Nom complet</Label>
                <Input
                  id="name"
                  defaultValue="John Doe"
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-slate-300">Email</Label>
                <Input
                  id="email"
                  type="email"
                  defaultValue="john@example.com"
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="bio" className="text-slate-300">Bio</Label>
              <Textarea
                id="bio"
                placeholder="Parlez-nous de vous..."
                className="bg-slate-700 border-slate-600 text-white"
              />
            </div>
            <Button className="bg-primary hover:bg-primary/90">
              <Save className="w-4 h-4 mr-2" />
              Sauvegarder
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notifications
            </CardTitle>
            <CardDescription>
              Gérez vos préférences de notification
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-white">Notifications email</h4>
                <p className="text-sm text-slate-400">Recevez des emails pour les mises à jour importantes</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-white">Notifications de génération</h4>
                <p className="text-sm text-slate-400">Soyez notifié quand vos vidéos sont prêtes</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-white">Newsletter marketing</h4>
                <p className="text-sm text-slate-400">Conseils et actualités sur le marketing vidéo</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Palette className="w-5 h-5" />
              Branding
            </CardTitle>
            <CardDescription>
              Personnalisez l'apparence de vos vidéos
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="logo" className="text-slate-300">Logo (URL)</Label>
              <Input
                id="logo"
                placeholder="https://example.com/logo.png"
                className="bg-slate-700 border-slate-600 text-white"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="primary-color" className="text-slate-300">Couleur primaire</Label>
                <Input
                  id="primary-color"
                  type="color"
                  defaultValue="#8B5CF6"
                  className="bg-slate-700 border-slate-600 h-10"
                />
              </div>
              <div>
                <Label htmlFor="secondary-color" className="text-slate-300">Couleur secondaire</Label>
                <Input
                  id="secondary-color"
                  type="color"
                  defaultValue="#22D3EE"
                  className="bg-slate-700 border-slate-600 h-10"
                />
              </div>
            </div>
            <Button className="bg-primary hover:bg-primary/90">
              <Save className="w-4 h-4 mr-2" />
              Sauvegarder
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Globe className="w-5 h-5" />
              Réseaux sociaux
            </CardTitle>
            <CardDescription>
              Connectez vos comptes pour la publication automatique
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">T</span>
                </div>
                <div>
                  <h4 className="font-medium text-white">TikTok</h4>
                  <p className="text-sm text-slate-400">Non connecté</p>
                </div>
              </div>
              <Button variant="outline" className="border-slate-600">
                Connecter
              </Button>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">I</span>
                </div>
                <div>
                  <h4 className="font-medium text-white">Instagram</h4>
                  <p className="text-sm text-slate-400">@moncompte</p>
                </div>
              </div>
              <Button variant="outline" className="border-slate-600 text-red-400">
                Déconnecter
              </Button>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">Y</span>
                </div>
                <div>
                  <h4 className="font-medium text-white">YouTube</h4>
                  <p className="text-sm text-slate-400">Non connecté</p>
                </div>
              </div>
              <Button variant="outline" className="border-slate-600">
                Connecter
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700 border-red-500/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-red-500" />
              Zone de danger
            </CardTitle>
            <CardDescription>
              Actions irréversibles sur votre compte
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="border-red-500 text-red-500 hover:bg-red-500/10">
              <Trash2 className="w-4 h-4 mr-2" />
              Supprimer mon compte
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}