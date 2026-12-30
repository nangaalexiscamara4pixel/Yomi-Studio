import { defineConfig } from 'astro/config';
import { site } from './src/contenu/site.ts';

// Adresse publique : celle de src/contenu/site.ts, sinon celle fournie par Vercel.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const url = site.url || (vercel ? `https://${vercel}` : 'http://localhost:4321');

/** Rappelle, à chaque build, ce qui manque avant la mise en ligne. */
const verifierContenu = {
  name: 'yomi-verifier-contenu',
  hooks: {
    'astro:build:done': ({ logger }) => {
      const chiffres = site.whatsapp.replace(/\D/g, '').replace(/^00/, '');
      if (!/^\d{8,15}$/.test(chiffres))
        logger.warn('NUMÉRO WHATSAPP MANQUANT OU INVALIDE : les demandes ne vous parviendront pas. À renseigner dans src/contenu/site.ts');
      if (!site.email) logger.warn('Adresse e-mail non renseignée (masquée sur le site).');
      const vides = Object.entries(site.reseaux).filter(([, v]) => !v).map(([k]) => k);
      if (vides.length) logger.warn(`Réseaux non renseignés (masqués sur le site) : ${vides.join(', ')}`);
      if (url.startsWith('http://localhost')) logger.warn('Adresse du site inconnue : renseignez `url` pour le partage et le référencement.');
    },
  },
};

export default defineConfig({
  site: url,
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: [verifierContenu],
});
