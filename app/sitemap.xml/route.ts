import { NextResponse } from 'next/server';

export function GET() {
  const baseUrl = process.env.APP_BASE_URL || 'http://localhost:3000';
  
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${baseUrl}/fr</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}/en"/>
    <xhtml:link rel="alternate" hreflang="fr" href="${baseUrl}/fr"/>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/en</loc>
    <xhtml:link rel="alternate" hreflang="fr" href="${baseUrl}/fr"/>
    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}/en"/>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/fr/pricing</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}/en/pricing"/>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/en/pricing</loc>
    <xhtml:link rel="alternate" hreflang="fr" href="${baseUrl}/fr/pricing"/>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/fr/faq</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}/en/faq"/>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/en/faq</loc>
    <xhtml:link rel="alternate" hreflang="fr" href="${baseUrl}/fr/faq"/>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}