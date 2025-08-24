import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getTranslations } from '@/lib/translations';
import { 
  Brain, 
  Wand2, 
  Calendar, 
  BarChart3, 
  Palette, 
  Globe,
  Zap,
  Users,
  Video
} from 'lucide-react';

interface FeaturesSectionProps {
  locale: string;
}

export function FeaturesSection({ locale }: FeaturesSectionProps) {
  const t = getTranslations(locale);

  const features = [
    {
      icon: Brain,
      title: t.features.ai.title,
      description: t.features.ai.description,
      color: 'text-primary',
      bgColor: 'bg-primary/20',
    },
    {
      icon: Wand2,
      title: t.features.templates.title,
      description: t.features.templates.description,
      color: 'text-accent',
      bgColor: 'bg-accent/20',
    },
    {
      icon: Calendar,
      title: t.features.scheduling.title,
      description: t.features.scheduling.description,
      color: 'text-primary',
      bgColor: 'bg-primary/20',
    },
    {
      icon: BarChart3,
      title: t.features.analytics.title,
      description: t.features.analytics.description,
      color: 'text-accent',
      bgColor: 'bg-accent/20',
    },
    {
      icon: Palette,
      title: t.features.branding.title,
      description: t.features.branding.description,
      color: 'text-primary',
      bgColor: 'bg-primary/20',
    },
    {
      icon: Globe,
      title: t.features.multilang.title,
      description: t.features.multilang.description,
      color: 'text-accent',
      bgColor: 'bg-accent/20',
    },
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
            {t.features.title}
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            {t.features.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="bg-slate-800 border-slate-700 hover:bg-slate-700 transition-all duration-200">
              <CardHeader>
                <div className={`w-12 h-12 ${feature.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <CardTitle className="text-white">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-slate-300">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Features Grid */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Zap className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">
              {t.features.speed.title}
            </h3>
            <p className="text-slate-400">
              {t.features.speed.description}
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">
              {t.features.collaboration.title}
            </h3>
            <p className="text-slate-400">
              {t.features.collaboration.description}
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Video className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">
              {t.features.quality.title}
            </h3>
            <p className="text-slate-400">
              {t.features.quality.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}