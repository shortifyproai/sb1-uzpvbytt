import { Header } from '@/components/marketing/header';
import { Footer } from '@/components/marketing/footer';
import { getTranslations } from '@/lib/translations';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, DollarSign, TrendingUp, Zap } from 'lucide-react';

type Props = {
  params: { locale: string };
};

export default function AffiliatePage({ params }: Props) {
  const t = getTranslations(params.locale);

  return (
    <div className="min-h-screen bg-slate-900">
      <Header locale={params.locale} />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold gradient-text mb-6">
              {t.affiliate.title}
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-8">
              {t.affiliate.subtitle}
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              {t.affiliate.joinButton}
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-white">30%</CardTitle>
                <CardDescription>{t.affiliate.commission}</CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-white">60 {t.affiliate.days}</CardTitle>
                <CardDescription>{t.affiliate.cookieLife}</CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-white">€50</CardTitle>
                <CardDescription>{t.affiliate.minPayout}</CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-white">{t.affiliate.realTime}</CardTitle>
                <CardDescription>{t.affiliate.tracking}</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                {t.affiliate.howItWorks}
              </h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <Badge variant="outline" className="min-w-8 h-8 rounded-full flex items-center justify-center">
                    1
                  </Badge>
                  <div>
                    <h3 className="font-semibold text-white mb-1">
                      {t.affiliate.step1.title}
                    </h3>
                    <p className="text-slate-400">
                      {t.affiliate.step1.description}
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Badge variant="outline" className="min-w-8 h-8 rounded-full flex items-center justify-center">
                    2
                  </Badge>
                  <div>
                    <h3 className="font-semibold text-white mb-1">
                      {t.affiliate.step2.title}
                    </h3>
                    <p className="text-slate-400">
                      {t.affiliate.step2.description}
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Badge variant="outline" className="min-w-8 h-8 rounded-full flex items-center justify-center">
                    3
                  </Badge>
                  <div>
                    <h3 className="font-semibold text-white mb-1">
                      {t.affiliate.step3.title}
                    </h3>
                    <p className="text-slate-400">
                      {t.affiliate.step3.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">{t.affiliate.resources}</CardTitle>
                <CardDescription>{t.affiliate.resourcesDesc}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-slate-700 rounded-lg">
                  <span className="text-white">{t.affiliate.banners}</span>
                  <Badge variant="secondary">20+</Badge>
                </div>
                <div className="flex justify-between items-center p-3 bg-slate-700 rounded-lg">
                  <span className="text-white">{t.affiliate.emailTemplates}</span>
                  <Badge variant="secondary">15+</Badge>
                </div>
                <div className="flex justify-between items-center p-3 bg-slate-700 rounded-lg">
                  <span className="text-white">{t.affiliate.videoAds}</span>
                  <Badge variant="secondary">10+</Badge>
                </div>
                <div className="flex justify-between items-center p-3 bg-slate-700 rounded-lg">
                  <span className="text-white">{t.affiliate.socialPosts}</span>
                  <Badge variant="secondary">25+</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer locale={params.locale} />
    </div>
  );
}