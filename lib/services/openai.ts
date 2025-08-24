import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface ScriptGenerationOptions {
  prompt: string;
  agent: string;
  language: string;
  duration: number; // in seconds
}

export interface GeneratedScript {
  title: string;
  script: string;
  hashtags: string[];
  hook: string;
  cta: string;
}

export async function generateScript(options: ScriptGenerationOptions): Promise<GeneratedScript> {
  if (!process.env.OPENAI_API_KEY) {
    // Fallback to simulator
    return {
      title: options.prompt.slice(0, 50) + (options.prompt.length > 50 ? '...' : ''),
      script: 'Ceci est un script généré en mode simulateur. Le contenu réel sera créé avec votre clé API OpenAI.',
      hashtags: ['#shortifypro', '#ai', '#viral'],
      hook: 'Découvrez cette astuce incroyable !',
      cta: 'Suivez pour plus de conseils !',
    };
  }

  const systemPrompt = `Tu es un expert en création de contenu viral pour les réseaux sociaux. Tu crées des scripts pour des vidéos courtes (TikTok, Instagram Reels, YouTube Shorts).

Agent spécialisé: ${options.agent}
Langue: ${options.language}
Durée cible: ${options.duration} secondes

Règles importantes:
- Script engageant dès les 3 premières secondes
- Langage simple et accessible
- Call-to-action clair à la fin
- Hashtags pertinents
- Respecter la durée demandée
- Pas de conseils financiers si crypto/finance
- Contenu éducatif et divertissant

Format de réponse JSON:
{
  "title": "Titre accrocheur",
  "script": "Script complet avec timing naturel",
  "hashtags": ["#tag1", "#tag2", "#tag3"],
  "hook": "Phrase d'accroche",
  "cta": "Call to action"
}`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: options.prompt }
      ],
      temperature: 0.8,
      max_tokens: 1000,
    });

    const response = completion.choices[0]?.message?.content;
    if (!response) throw new Error('No response from OpenAI');

    return JSON.parse(response);
  } catch (error) {
    console.error('OpenAI API Error:', error);
    // Fallback to simulator on error
    return {
      title: options.prompt.slice(0, 50) + '...',
      script: 'Erreur lors de la génération du script. Vérifiez votre clé API OpenAI.',
      hashtags: ['#shortifypro', '#ai'],
      hook: 'Une erreur est survenue',
      cta: 'Réessayez plus tard',
    };
  }
}