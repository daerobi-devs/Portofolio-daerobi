import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/moments/studio-dae-admin'],
    },
    sitemap: 'https://daerobi.my.id/sitemap.xml',
  };
}
