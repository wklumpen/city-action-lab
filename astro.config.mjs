// @ts-check
import { defineConfig } from 'astro/config';

// Old Squarespace URLs, kept working after the move to /team/<slug>.
const oldProfiles = {
  'david-cooper': 'david-cooper',
  'niles-friedman': 'niles-friedman',
  'alex-ga': 'alex-gaio',
  'willem-klumpenhouer': 'willem-klumpenhouwer',
  'kelly-rowe': 'kelly-rowe',
  'zachary-spicer': 'zachary-spicer',
  'courtney-walcott': 'courtney-walcott',
  'roger-barres': 'roger-barres',
  'gabrielle-bouchard': 'gabrielle-bouchard',
  'savina-caporali': 'savina-caporali',
  'kate-graham': 'kate-graham',
  'alex-long': 'alex-long',
  'william-sutter': 'william-sutter',
};

// GitHub Pages serves the site under /city-action-lab/ until the domain moves over.
// SITE_URL and BASE_PATH are set in .github/workflows/deploy.yml.
const base = process.env.BASE_PATH ?? '/';
const withBase = (/** @type {string} */ path) => `${base.replace(/\/$/, '')}${path}` || '/';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://www.cityactionlab.org',
  base,
  // 4321 (Astro's default) is used by another local site.
  // Listen on the network so the site is reachable from other machines as munin.
  server: { port: 4330, host: true, allowedHosts: ['munin'] },
  redirects: {
    '/home': withBase('/'),
    '/rob-krauss': withBase('/team'),
    ...Object.fromEntries(
      Object.entries(oldProfiles).map(([from, to]) => [`/${from}`, withBase(`/team/${to}`)]),
    ),
  },
});
