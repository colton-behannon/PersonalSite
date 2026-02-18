// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
const site = process.env.SITE_URL ?? (process.env.CF_PAGES_URL ? `https://${process.env.CF_PAGES_URL}` : 'https://example.com');

export default defineConfig({
	site,
	output: 'static',
});
