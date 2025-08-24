import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create Plans
  const plans = [
    {
      name: 'trial',
      description: 'Essai gratuit 14 jours',
      credits: 200,
      price: 0,
      interval: 'trial',
      isActive: true,
    },
    {
      name: 'starter',
      description: 'Parfait pour commencer',
      credits: 500,
      price: 29,
      interval: 'month',
      isActive: true,
    },
    {
      name: 'pro',
      description: 'Pour les créateurs sérieux',
      credits: 2000,
      price: 79,
      interval: 'month',
      isActive: true,
    },
    {
      name: 'max',
      description: 'Pour les équipes et agences',
      credits: 5000,
      price: 149,
      interval: 'month',
      isActive: true,
    },
  ];

  for (const plan of plans) {
    await prisma.plan.upsert({
      where: { name: plan.name },
      update: plan,
      create: plan,
    });
  }

  // Create Agents
  const agents = [
    {
      name: 'money-online',
      displayName: 'Argent en Ligne',
      description: 'Créez du contenu sur les revenus passifs et l\'entrepreneuriat en ligne',
      niche: 'finance',
      language: 'fr',
      prompt: 'Tu es un expert en revenus passifs et entrepreneuriat en ligne. Crée du contenu éducatif et inspirant sur les moyens de gagner de l\'argent sur internet.',
      style: { colors: ['#10B981', '#059669'], tone: 'motivational' },
      schedule: { frequency: 'daily', time: '09:00', timezone: 'Europe/Paris' },
      cta: { text: 'Commencez votre business en ligne', link: 'https://example.com' },
    },
    {
      name: 'ai-tools',
      displayName: 'Outils IA',
      description: 'Présentez les derniers outils d\'intelligence artificielle',
      niche: 'technology',
      language: 'fr',
      prompt: 'Tu es un expert en intelligence artificielle et outils IA. Présente les outils les plus utiles et innovants du moment.',
      style: { colors: ['#8B5CF6', '#7C3AED'], tone: 'informative' },
      schedule: { frequency: 'daily', time: '14:00', timezone: 'Europe/Paris' },
      cta: { text: 'Découvrez plus d\'outils IA', link: 'https://example.com' },
    },
    {
      name: 'crypto',
      displayName: 'Crypto Actualités',
      description: 'Suivez l\'actualité des cryptomonnaies (sans conseils financiers)',
      niche: 'cryptocurrency',
      language: 'fr',
      prompt: 'Tu es un expert en cryptomonnaies. Présente les actualités crypto de manière éducative SANS donner de conseils financiers.',
      style: { colors: ['#F59E0B', '#D97706'], tone: 'analytical' },
      schedule: { frequency: 'daily', time: '18:00', timezone: 'Europe/Paris' },
      cta: { text: 'Restez informé crypto', link: 'https://example.com' },
    },
    {
      name: 'affiliate-marketing',
      displayName: 'Marketing d\'Affiliation',
      description: 'Stratégies et conseils pour le marketing d\'affiliation',
      niche: 'marketing',
      language: 'fr',
      prompt: 'Tu es un expert en marketing d\'affiliation. Partage des stratégies pratiques et éthiques pour réussir dans l\'affiliation.',
      style: { colors: ['#EF4444', '#DC2626'], tone: 'practical' },
    },
    {
      name: 'ecommerce',
      displayName: 'E-commerce',
      description: 'Conseils pour créer et développer un business e-commerce',
      niche: 'business',
      language: 'fr',
      prompt: 'Tu es un expert e-commerce. Donne des conseils pratiques pour créer et développer une boutique en ligne rentable.',
      style: { colors: ['#06B6D4', '#0891B2'], tone: 'actionable' },
    },
    {
      name: 'youtube-faceless',
      displayName: 'YouTube Faceless',
      description: 'Créez une chaîne YouTube sans montrer votre visage',
      niche: 'content-creation',
      language: 'fr',
      prompt: 'Tu es un expert en création de chaînes YouTube faceless. Partage des stratégies pour créer du contenu vidéo sans montrer son visage.',
      style: { colors: ['#F43F5E', '#E11D48'], tone: 'creative' },
    },
    {
      name: 'kdp',
      displayName: 'KDP Publishing',
      description: 'Réussir dans l\'auto-édition avec Kindle Direct Publishing',
      niche: 'publishing',
      language: 'fr',
      prompt: 'Tu es un expert en auto-édition KDP. Donne des conseils pour réussir à publier et vendre des livres sur Amazon KDP.',
      style: { colors: ['#8B5A2B', '#A0522D'], tone: 'educational' },
    },
    {
      name: 'freelance',
      displayName: 'Freelancing',
      description: 'Développez votre activité de freelance',
      niche: 'career',
      language: 'fr',
      prompt: 'Tu es un expert en freelancing. Partage des conseils pour démarrer, développer et réussir en tant que freelance.',
      style: { colors: ['#7C2D12', '#A16207'], tone: 'professional' },
    },
    {
      name: 'newsletter',
      displayName: 'Newsletter Business',
      description: 'Monétisez votre newsletter et développez votre audience',
      niche: 'email-marketing',
      language: 'fr',
      prompt: 'Tu es un expert en newsletter marketing. Explique comment créer, développer et monétiser une newsletter.',
      style: { colors: ['#0D9488', '#047857'], tone: 'strategic' },
    },
    {
      name: 'micro-saas',
      displayName: 'Micro SaaS',
      description: 'Créez et lancez votre micro SaaS',
      niche: 'startup',
      language: 'fr',
      prompt: 'Tu es un expert en micro SaaS. Guide pour créer, développer et monétiser de petites applications SaaS.',
      style: { colors: ['#7C3AED', '#6D28D9'], tone: 'innovative' },
    },
    {
      name: 'history',
      displayName: 'Histoire',
      description: 'Découvrez les événements historiques fascinants',
      niche: 'education',
      language: 'fr',
      prompt: 'Tu es un historien passionné. Raconte des événements historiques de manière captivante et accessible.',
      style: { colors: ['#92400E', '#78350F'], tone: 'storytelling' },
    },
    {
      name: 'science',
      displayName: 'Science',
      description: 'Vulgarisez les découvertes scientifiques',
      niche: 'education',
      language: 'fr',
      prompt: 'Tu es un vulgarisateur scientifique. Explique les découvertes et concepts scientifiques de manière simple et passionnante.',
      style: { colors: ['#1E40AF', '#1D4ED8'], tone: 'educational' },
    },
    {
      name: 'cinema',
      displayName: 'Cinéma',
      description: 'Partagez votre passion pour le 7ème art',
      niche: 'entertainment',
      language: 'fr',
      prompt: 'Tu es un critique de cinéma passionné. Parle de films, réalisateurs, et actualités du cinéma.',
      style: { colors: ['#DC2626', '#B91C1C'], tone: 'passionate' },
    },
    {
      name: 'books',
      displayName: 'Livres',
      description: 'Recommandations et critiques littéraires',
      niche: 'literature',
      language: 'fr',
      prompt: 'Tu es un passionné de littérature. Recommande des livres et partage des analyses littéraires accessibles.',
      style: { colors: ['#059669', '#047857'], tone: 'intellectual' },
    },
    {
      name: 'psychology',
      displayName: 'Psychologie',
      description: 'Concepts psychologiques appliqués au quotidien',
      niche: 'wellness',
      language: 'fr',
      prompt: 'Tu es un psychologue vulgarisateur. Explique les concepts psychologiques et leur application dans la vie quotidienne.',
      style: { colors: ['#7C2D12', '#92400E'], tone: 'empathetic' },
    },
    {
      name: 'parenting',
      displayName: 'Parentalité',
      description: 'Conseils et astuces pour parents',
      niche: 'family',
      language: 'fr',
      prompt: 'Tu es un expert en parentalité bienveillante. Partage des conseils pratiques pour accompagner les enfants.',
      style: { colors: ['#EC4899', '#DB2777'], tone: 'caring' },
    },
    {
      name: 'beauty',
      displayName: 'Beauté',
      description: 'Conseils beauté et soins personnels',
      niche: 'beauty',
      language: 'fr',
      prompt: 'Tu es une experte beauté. Partage des conseils, astuces et tendances beauté accessibles à tous.',
      style: { colors: ['#F472B6', '#EC4899'], tone: 'inspiring' },
    },
    {
      name: 'automotive',
      displayName: 'Automobile',
      description: 'Actualités et conseils automobiles',
      niche: 'automotive',
      language: 'fr',
      prompt: 'Tu es un expert automobile. Parle de voitures, innovations, conseils d\'entretien et actualités du secteur.',
      style: { colors: ['#374151', '#4B5563'], tone: 'technical' },
    },
    {
      name: 'real-estate',
      displayName: 'Immobilier',
      description: 'Conseils immobiliers (sans conseils financiers)',
      niche: 'real-estate',
      language: 'fr',
      prompt: 'Tu es un expert immobilier. Partage des conseils sur l\'immobilier SANS donner de conseils financiers spécifiques.',
      style: { colors: ['#059669', '#047857'], tone: 'informative' },
    },
    {
      name: 'pets',
      displayName: 'Animaux',
      description: 'Conseils pour prendre soin de vos animaux de compagnie',
      niche: 'pets',
      language: 'fr',
      prompt: 'Tu es un expert en soins animaliers. Donne des conseils pour le bien-être des animaux de compagnie.',
      style: { colors: ['#D97706', '#B45309'], tone: 'loving' },
    },
    {
      name: 'sports',
      displayName: 'Sport',
      description: 'Actualités sportives et conseils fitness',
      niche: 'sports',
      language: 'fr',
      prompt: 'Tu es un expert en sport et fitness. Partage actualités sportives, conseils d\'entraînement et motivation.',
      style: { colors: ['#DC2626', '#B91C1C'], tone: 'energetic' },
    },
    {
      name: 'motivation',
      displayName: 'Motivation',
      description: 'Citations et conseils motivationnels',
      niche: 'motivation',
      language: 'fr',
      prompt: 'Tu es un coach en développement personnel. Partage des messages motivants et des conseils de vie positifs.',
      style: { colors: ['#F59E0B', '#D97706'], tone: 'uplifting' },
    },
    {
      name: 'trivia',
      displayName: 'Culture Générale',
      description: 'Faits amusants et culture générale',
      niche: 'education',
      language: 'fr',
      prompt: 'Tu es un expert en culture générale. Partage des anecdotes, faits insolites et connaissances diverses.',
      style: { colors: ['#8B5CF6', '#7C3AED'], tone: 'entertaining' },
    },
    {
      name: 'gaming',
      displayName: 'Gaming',
      description: 'Actualités et conseils gaming',
      niche: 'gaming',
      language: 'fr',
      prompt: 'Tu es un expert gaming. Partage actualités jeux vidéo, conseils, reviews et tendances gaming.',
      style: { colors: ['#3B82F6', '#2563EB'], tone: 'enthusiastic' },
    },
    {
      name: 'space',
      displayName: 'Espace',
      description: 'Explorez les mystères de l\'univers',
      niche: 'science',
      language: 'fr',
      prompt: 'Tu es un expert en astronomie et espace. Vulgarise les découvertes spatiales et mystères de l\'univers.',
      style: { colors: ['#1E1B4B', '#312E81'], tone: 'wonder' },
    },
  ];

  for (const agent of agents) {
    await prisma.agent.upsert({
      where: { name: agent.name },
      update: agent,
      create: agent,
    });
  }

  // Create Templates
  const templates = [
    {
      name: 'faceless-broll',
      displayName: 'B-roll + Sous-titres',
      description: 'Vidéo avec b-roll et sous-titres stylisés',
      category: 'faceless',
      config: {
        layout: 'vertical',
        captions: { position: 'center', style: 'bold' },
        transitions: 'smooth',
        music: true,
      },
    },
    {
      name: 'animated-slides',
      displayName: 'Slides Animées',
      description: 'Présentation avec slides et animations',
      category: 'presentation',
      config: {
        layout: 'slides',
        animations: 'fade',
        background: 'gradient',
        text: { size: 'large', weight: 'bold' },
      },
    },
    {
      name: 'gameplay-overlay',
      displayName: 'Overlay Gaming',
      description: 'Overlay pour gameplay avec commentaires',
      category: 'gaming',
      config: {
        layout: 'overlay',
        opacity: 0.8,
        position: 'bottom',
        style: 'modern',
      },
    },
    {
      name: 'market-ticker',
      displayName: 'Ticker Marché',
      description: 'Affichage type ticker financier (avec disclaimer)',
      category: 'finance',
      config: {
        layout: 'ticker',
        disclaimer: 'Pas un conseil financier',
        colors: ['#10B981', '#EF4444'],
        animation: 'scroll',
      },
    },
    {
      name: 'checklist',
      displayName: 'Liste à Cocher',
      description: 'Format liste avec éléments qui s\'affichent',
      category: 'educational',
      config: {
        layout: 'checklist',
        animation: 'appear',
        checkmark: true,
        background: 'minimal',
      },
    },
    {
      name: 'whiteboard',
      displayName: 'Tableau Blanc',
      description: 'Style tableau blanc avec animations d\'écriture',
      category: 'educational',
      config: {
        layout: 'whiteboard',
        handwriting: true,
        markers: ['black', 'blue', 'red'],
        background: 'white',
      },
    },
    {
      name: 'device-mockup',
      displayName: 'Mockup Appareil',
      description: 'Présentation sur écran de téléphone/ordinateur',
      category: 'tech',
      config: {
        layout: 'mockup',
        device: 'phone',
        screen: 'responsive',
        background: 'gradient',
      },
    },
    {
      name: 'listicle',
      displayName: 'Top Liste',
      description: 'Format top liste avec compteur',
      category: 'entertainment',
      config: {
        layout: 'listicle',
        counter: true,
        transitions: 'slide',
        numbering: 'descending',
      },
    },
    {
      name: 'news-explainer',
      displayName: 'Actualité Expliquée',
      description: 'Format actualité avec éléments graphiques',
      category: 'news',
      config: {
        layout: 'news',
        graphics: true,
        timeline: true,
        sources: 'display',
      },
    },
    {
      name: 'beauty-routine',
      displayName: 'Routine Beauté',
      description: 'Format spécialisé pour contenu beauté avec b-roll',
      category: 'beauty',
      config: {
        layout: 'beauty',
        steps: true,
        products: 'highlight',
        lighting: 'soft',
      },
    },
  ];

  for (const template of templates) {
    await prisma.template.upsert({
      where: { name: template.name },
      update: template,
      create: template,
    });
  }

  console.log('✅ Database seeded successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });