interface Translation {
  [key: string]: any;
}

const translations: Record<string, Translation> = {
  fr: {
    nav: {
      pricing: 'Tarifs',
      faq: 'FAQ',
      affiliate: 'Affiliation',
      login: 'Connexion',
      signup: 'Inscription',
    },
    hero: {
      badge: 'Nouveau : 25 agents IA spécialisés',
      title: 'Créez des vidéos courtes automatiquement',
      subtitle: 'Générez du contenu viral pour TikTok, Instagram et YouTube avec notre IA avancée. Plus de 25 agents spécialisés pour tous vos besoins.',
      cta: {
        primary: 'Commencer gratuitement',
        secondary: 'Voir les tarifs',
      },
      stats: {
        agents: 'Agents IA spécialisés',
        templates: 'Modèles professionnels',
        videos: 'Vidéos générées',
      },
    },
    features: {
      title: 'Tout ce dont vous avez besoin',
      subtitle: 'Une plateforme complète pour créer, programmer et analyser vos vidéos courtes.',
      ai: {
        title: 'Intelligence Artificielle Avancée',
        description: 'Des agents IA spécialisés par niche pour générer du contenu pertinent et engageant.',
      },
      templates: {
        title: 'Modèles Professionnels',
        description: 'Plus de 10 modèles conçus pour maximiser l\'engagement sur toutes les plateformes.',
      },
      scheduling: {
        title: 'Planification Automatique',
        description: 'Programmez vos publications sur TikTok, Instagram et YouTube en quelques clics.',
      },
      analytics: {
        title: 'Analytiques Détaillées',
        description: 'Suivez les performances de vos vidéos et optimisez votre stratégie de contenu.',
      },
      branding: {
        title: 'Kit de Marque Personnalisé',
        description: 'Ajoutez votre logo, vos couleurs et votre identité visuelle à toutes vos créations.',
      },
      multilang: {
        title: 'Support Multilingue',
        description: 'Créez du contenu en français et en anglais avec des voix naturelles.',
      },
      speed: {
        title: 'Génération Ultra-Rapide',
        description: 'Créez une vidéo complète en moins de 5 minutes avec notre technologie optimisée.',
      },
      collaboration: {
        title: 'Collaboration d\'Équipe',
        description: 'Travaillez en équipe sur vos projets avec des permissions granulaires.',
      },
      quality: {
        title: 'Qualité Professionnelle',
        description: 'Export en 1080p avec optimisation automatique pour chaque plateforme sociale.',
      },
    },
    pricing: {
      title: 'Tarifs simples et transparents',
      subtitle: 'Choisissez le plan qui correspond à vos besoins. Changez ou annulez à tout moment.',
      monthly: 'Mensuel',
      annual: 'Annuel',
      save: 'Économisez',
      perMonth: '/mois',
      billedAnnually: 'facturé annuellement',
      popular: 'Populaire',
      getStarted: 'Commencer',
      needMore: 'Besoin de plus de crédits ?',
      contact: 'Contactez-nous',
      trial: {
        title: 'Essai gratuit de 14 jours',
        description: '200 crédits offerts + 1 vidéo gratuite sans engagement',
        button: 'Commencer l\'essai gratuit',
      },
      plans: {
        starter: {
          name: 'Starter',
          description: 'Parfait pour commencer',
          features: {
            credits: '500 crédits/mois (~25 vidéos)',
            agents: 'Accès à 10 agents IA',
            templates: '5 modèles de base',
            support: 'Support par email',
          },
        },
        pro: {
          name: 'Pro',
          description: 'Pour les créateurs sérieux',
          features: {
            credits: '2000 crédits/mois (~100 vidéos)',
            agents: 'Accès à tous les 25 agents IA',
            templates: 'Tous les modèles premium',
            scheduling: 'Planification automatique',
            analytics: 'Analytiques avancées',
            priority: 'Support prioritaire',
          },
        },
        max: {
          name: 'Max',
          description: 'Pour les équipes et agences',
          features: {
            credits: '5000 crédits/mois (~250 vidéos)',
            everything: 'Tout du plan Pro',
            white_label: 'Solution en marque blanche',
            api: 'Accès API complet',
            dedicated: 'Manager dédié',
          },
        },
      },
    },
    faq: {
      title: 'Questions fréquentes',
      subtitle: 'Tout ce que vous devez savoir sur ShortifyPro.ai.',
      items: {
        howItWorks: {
          question: 'Comment fonctionne ShortifyPro.ai ?',
          answer: 'Notre IA génère automatiquement le script, la voix-off, les visuels et les sous-titres pour créer des vidéos courtes engageantes. Vous n\'avez qu\'à choisir votre agent IA spécialisé et laisser la magie opérer.',
        },
        credits: {
          question: 'Comment fonctionnent les crédits ?',
          answer: 'Chaque vidéo coûte environ 20 crédits : 3 pour le script, 2-5 pour la voix, 8 pour les visuels, 2 pour les sous-titres et 5 pour l\'export. Les crédits se rechargent chaque mois selon votre plan.',
        },
        languages: {
          question: 'Quelles langues sont supportées ?',
          answer: 'Nous supportons actuellement le français et l\'anglais avec des voix naturelles. D\'autres langues seront ajoutées prochainement.',
        },
        platforms: {
          question: 'Sur quelles plateformes puis-je publier ?',
          answer: 'Vous pouvez publier directement sur TikTok, Instagram Reels et YouTube Shorts, ou télécharger vos vidéos pour les publier manuellement.',
        },
        customization: {
          question: 'Puis-je personnaliser mes vidéos ?',
          answer: 'Oui ! Vous pouvez ajouter votre logo, choisir vos couleurs, personnaliser les modèles et même modifier le script généré avant la création.',
        },
        support: {
          question: 'Quel support proposez-vous ?',
          answer: 'Nous offrons un support par email pour tous les plans, avec un support prioritaire pour les plans Pro et Max. Une base de connaissances complète est également disponible.',
        },
      },
    },
    cta: {
      title: 'Prêt à créer du contenu viral ?',
      subtitle: 'Rejoignez des milliers de créateurs qui utilisent déjà ShortifyPro.ai pour développer leur audience.',
      button: 'Commencer gratuitement',
      pricing: 'Voir les tarifs',
    },
    footer: {
      description: 'La plateforme IA pour créer des vidéos courtes automatiquement.',
      rights: 'Tous droits réservés.',
      product: 'Produit',
      company: 'Entreprise',
      legal: 'Légal',
      dashboard: 'Tableau de bord',
      contact: 'Contact',
      terms: 'Conditions d\'utilisation',
      privacy: 'Politique de confidentialité',
    },
    auth: {
      email: 'Email',
      password: 'Mot de passe',
      name: 'Nom complet',
      login: {
        title: 'Connexion',
        subtitle: 'Connectez-vous à votre compte',
        button: 'Se connecter',
        noAccount: 'Pas de compte ?',
        signupLink: 'Inscrivez-vous',
      },
      signup: {
        title: 'Inscription',
        subtitle: 'Créez votre compte gratuit',
        button: 'Créer mon compte',
        hasAccount: 'Déjà un compte ?',
        loginLink: 'Connectez-vous',
        terms: 'J\'accepte les',
        termsLink: 'conditions d\'utilisation',
      },
    },
    affiliate: {
      title: 'Programme d\'affiliation',
      subtitle: 'Gagnez 30% de commission sur chaque vente que vous générez. Rejoignez notre programme d\'affiliation et monétisez votre audience.',
      joinButton: 'Rejoindre le programme',
      commission: 'Commission récurrente',
      days: 'jours',
      cookieLife: 'Durée de cookie',
      minPayout: 'Paiement minimum',
      realTime: 'Temps réel',
      tracking: 'Suivi des conversions',
      howItWorks: 'Comment ça marche',
      resources: 'Ressources marketing',
      resourcesDesc: 'Tous les outils dont vous avez besoin',
      banners: 'Bannières publicitaires',
      emailTemplates: 'Templates d\'email',
      videoAds: 'Publicités vidéo',
      socialPosts: 'Posts réseaux sociaux',
      step1: {
        title: 'Inscrivez-vous',
        description: 'Créez votre compte affilié gratuitement et obtenez votre lien unique.',
      },
      step2: {
        title: 'Partagez',
        description: 'Partagez ShortifyPro.ai avec votre audience via vos contenus, emails, réseaux sociaux.',
      },
      step3: {
        title: 'Gagnez',
        description: 'Recevez 30% de commission sur chaque abonnement généré via votre lien pendant 12 mois.',
      },
    },
    legal: {
      privacy: {
        title: 'Politique de confidentialité',
        lastUpdated: 'Dernière mise à jour',
        dataCollection: {
          title: 'Collecte des données',
          content: 'Nous collectons les informations que vous nous fournissez directement, comme votre nom, adresse email, et préférences de compte lorsque vous vous inscrivez à nos services.',
        },
        dataUsage: {
          title: 'Utilisation des données',
          content: 'Nous utilisons vos informations pour fournir, maintenir et améliorer nos services, traiter les transactions, et vous envoyer des communications liées au service.',
        },
        cookies: {
          title: 'Cookies et technologies similaires',
          content: 'Nous utilisons des cookies et des technologies similaires pour améliorer votre expérience, analyser l\'utilisation et personnaliser le contenu.',
        },
        rights: {
          title: 'Vos droits',
          content: 'Vous avez le droit d\'accéder, de rectifier, de supprimer vos données personnelles ou de limiter leur traitement. Contactez-nous pour exercer ces droits.',
        },
        contact: {
          title: 'Contact',
          content: 'Pour toute question concernant cette politique de confidentialité, contactez-nous à',
        },
      },
      terms: {
        title: 'Conditions d\'utilisation',
        lastUpdated: 'Dernière mise à jour',
        acceptance: {
          title: 'Acceptation des conditions',
          content: 'En accédant et en utilisant ShortifyPro.ai, vous acceptez d\'être lié par ces conditions d\'utilisation et toutes les lois et réglementations applicables.',
        },
        service: {
          title: 'Description du service',
          content: 'ShortifyPro.ai fournit une plateforme de création automatisée de vidéos courtes utilisant l\'intelligence artificielle pour générer du contenu pour les réseaux sociaux.',
        },
        payment: {
          title: 'Paiement et facturation',
          content: 'Les frais d\'abonnement sont facturés à l\'avance sur une base mensuelle ou annuelle. Les remboursements sont traités selon notre politique de remboursement.',
        },
        prohibited: {
          title: 'Utilisations interdites',
          content: 'Vous ne pouvez pas utiliser notre service pour créer du contenu illégal, diffamatoire, offensant ou qui enfreint les droits de propriété intellectuelle de tiers.',
        },
        liability: {
          title: 'Limitation de responsabilité',
          content: 'ShortifyPro.ai ne sera pas responsable des dommages indirects, accessoires, spéciaux ou consécutifs résultant de l\'utilisation de nos services.',
        },
      },
    },
  },
  en: {
    nav: {
      pricing: 'Pricing',
      faq: 'FAQ',
      affiliate: 'Affiliate',
      login: 'Login',
      signup: 'Sign up',
    },
    hero: {
      badge: 'New: 25 specialized AI agents',
      title: 'Create short videos automatically',
      subtitle: 'Generate viral content for TikTok, Instagram and YouTube with our advanced AI. 25+ specialized agents for all your needs.',
      cta: {
        primary: 'Start for free',
        secondary: 'View pricing',
      },
      stats: {
        agents: 'Specialized AI agents',
        templates: 'Professional templates',
        videos: 'Videos generated',
      },
    },
    features: {
      title: 'Everything you need',
      subtitle: 'A complete platform to create, schedule and analyze your short videos.',
      ai: {
        title: 'Advanced Artificial Intelligence',
        description: 'Specialized AI agents by niche to generate relevant and engaging content.',
      },
      templates: {
        title: 'Professional Templates',
        description: '10+ templates designed to maximize engagement across all platforms.',
      },
      scheduling: {
        title: 'Automatic Scheduling',
        description: 'Schedule your posts on TikTok, Instagram and YouTube with just a few clicks.',
      },
      analytics: {
        title: 'Detailed Analytics',
        description: 'Track your video performance and optimize your content strategy.',
      },
      branding: {
        title: 'Custom Brand Kit',
        description: 'Add your logo, colors and visual identity to all your creations.',
      },
      multilang: {
        title: 'Multilingual Support',
        description: 'Create content in French and English with natural voices.',
      },
      speed: {
        title: 'Ultra-Fast Generation',
        description: 'Create a complete video in less than 5 minutes with our optimized technology.',
      },
      collaboration: {
        title: 'Team Collaboration',
        description: 'Work as a team on your projects with granular permissions.',
      },
      quality: {
        title: 'Professional Quality',
        description: '1080p export with automatic optimization for each social platform.',
      },
    },
    pricing: {
      title: 'Simple and transparent pricing',
      subtitle: 'Choose the plan that fits your needs. Change or cancel anytime.',
      monthly: 'Monthly',
      annual: 'Annual',
      save: 'Save',
      perMonth: '/month',
      billedAnnually: 'billed annually',
      popular: 'Popular',
      getStarted: 'Get started',
      needMore: 'Need more credits?',
      contact: 'Contact us',
      trial: {
        title: '14-day free trial',
        description: '200 credits offered + 1 free video with no commitment',
        button: 'Start free trial',
      },
      plans: {
        starter: {
          name: 'Starter',
          description: 'Perfect to get started',
          features: {
            credits: '500 credits/month (~25 videos)',
            agents: 'Access to 10 AI agents',
            templates: '5 basic templates',
            support: 'Email support',
          },
        },
        pro: {
          name: 'Pro',
          description: 'For serious creators',
          features: {
            credits: '2000 credits/month (~100 videos)',
            agents: 'Access to all 25 AI agents',
            templates: 'All premium templates',
            scheduling: 'Automatic scheduling',
            analytics: 'Advanced analytics',
            priority: 'Priority support',
          },
        },
        max: {
          name: 'Max',
          description: 'For teams and agencies',
          features: {
            credits: '5000 credits/month (~250 videos)',
            everything: 'Everything in Pro',
            white_label: 'White-label solution',
            api: 'Full API access',
            dedicated: 'Dedicated manager',
          },
        },
      },
    },
    faq: {
      title: 'Frequently asked questions',
      subtitle: 'Everything you need to know about ShortifyPro.ai.',
      items: {
        howItWorks: {
          question: 'How does ShortifyPro.ai work?',
          answer: 'Our AI automatically generates the script, voice-over, visuals and subtitles to create engaging short videos. You just need to choose your specialized AI agent and let the magic happen.',
        },
        credits: {
          question: 'How do credits work?',
          answer: 'Each video costs about 20 credits: 3 for the script, 2-5 for voice, 8 for visuals, 2 for subtitles and 5 for export. Credits are recharged each month according to your plan.',
        },
        languages: {
          question: 'What languages are supported?',
          answer: 'We currently support French and English with natural voices. More languages will be added soon.',
        },
        platforms: {
          question: 'Which platforms can I publish to?',
          answer: 'You can publish directly to TikTok, Instagram Reels and YouTube Shorts, or download your videos to publish manually.',
        },
        customization: {
          question: 'Can I customize my videos?',
          answer: 'Yes! You can add your logo, choose your colors, customize templates and even edit the generated script before creation.',
        },
        support: {
          question: 'What support do you offer?',
          answer: 'We offer email support for all plans, with priority support for Pro and Max plans. A comprehensive knowledge base is also available.',
        },
      },
    },
    cta: {
      title: 'Ready to create viral content?',
      subtitle: 'Join thousands of creators already using ShortifyPro.ai to grow their audience.',
      button: 'Start for free',
      pricing: 'View pricing',
    },
    footer: {
      description: 'The AI platform to create short videos automatically.',
      rights: 'All rights reserved.',
      product: 'Product',
      company: 'Company',
      legal: 'Legal',
      dashboard: 'Dashboard',
      contact: 'Contact',
      terms: 'Terms of service',
      privacy: 'Privacy policy',
    },
    auth: {
      email: 'Email',
      password: 'Password',
      name: 'Full name',
      login: {
        title: 'Login',
        subtitle: 'Sign in to your account',
        button: 'Sign in',
        noAccount: 'No account?',
        signupLink: 'Sign up',
      },
      signup: {
        title: 'Sign up',
        subtitle: 'Create your free account',
        button: 'Create my account',
        hasAccount: 'Already have an account?',
        loginLink: 'Sign in',
        terms: 'I accept the',
        termsLink: 'terms of service',
      },
    },
    affiliate: {
      title: 'Affiliate program',
      subtitle: 'Earn 30% commission on every sale you generate. Join our affiliate program and monetize your audience.',
      joinButton: 'Join the program',
      commission: 'Recurring commission',
      days: 'days',
      cookieLife: 'Cookie duration',
      minPayout: 'Minimum payout',
      realTime: 'Real time',
      tracking: 'Conversion tracking',
      howItWorks: 'How it works',
      resources: 'Marketing resources',
      resourcesDesc: 'All the tools you need',
      banners: 'Ad banners',
      emailTemplates: 'Email templates',
      videoAds: 'Video ads',
      socialPosts: 'Social media posts',
      step1: {
        title: 'Sign up',
        description: 'Create your affiliate account for free and get your unique link.',
      },
      step2: {
        title: 'Share',
        description: 'Share ShortifyPro.ai with your audience via your content, emails, social media.',
      },
      step3: {
        title: 'Earn',
        description: 'Receive 30% commission on each subscription generated via your link for 12 months.',
      },
    },
    legal: {
      privacy: {
        title: 'Privacy Policy',
        lastUpdated: 'Last updated',
        dataCollection: {
          title: 'Data Collection',
          content: 'We collect information you provide directly to us, such as your name, email address, and account preferences when you register for our services.',
        },
        dataUsage: {
          title: 'Data Usage',
          content: 'We use your information to provide, maintain and improve our services, process transactions, and send you service-related communications.',
        },
        cookies: {
          title: 'Cookies and similar technologies',
          content: 'We use cookies and similar technologies to improve your experience, analyze usage and personalize content.',
        },
        rights: {
          title: 'Your rights',
          content: 'You have the right to access, rectify, delete your personal data or limit their processing. Contact us to exercise these rights.',
        },
        contact: {
          title: 'Contact',
          content: 'For any questions regarding this privacy policy, contact us at',
        },
      },
      terms: {
        title: 'Terms of Service',
        lastUpdated: 'Last updated',
        acceptance: {
          title: 'Acceptance of terms',
          content: 'By accessing and using ShortifyPro.ai, you agree to be bound by these terms of service and all applicable laws and regulations.',
        },
        service: {
          title: 'Service description',
          content: 'ShortifyPro.ai provides an automated short video creation platform using artificial intelligence to generate content for social media.',
        },
        payment: {
          title: 'Payment and billing',
          content: 'Subscription fees are billed in advance on a monthly or annual basis. Refunds are processed according to our refund policy.',
        },
        prohibited: {
          title: 'Prohibited uses',
          content: 'You may not use our service to create illegal, defamatory, offensive content or content that infringes third-party intellectual property rights.',
        },
        liability: {
          title: 'Limitation of liability',
          content: 'ShortifyPro.ai will not be liable for indirect, incidental, special or consequential damages resulting from the use of our services.',
        },
      },
    },
  },
};

export function getTranslations(locale: string): Translation {
  return translations[locale] || translations.fr;
}