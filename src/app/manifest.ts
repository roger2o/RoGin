/*
 * The web app manifest: what a phone needs to install RoGin to its home screen
 * as a full-screen app rather than a browser bookmark. Next.js serves it at
 * /manifest.webmanifest and links it from every page automatically.
 *
 * Pattern adapted from Whist (src/pwa/manifest.ts). Colours: --bg-primary in
 * globals.css for both the theme colour (status bar, matching the navbar) and
 * the background colour (the splash screen while the app opens).
 *
 * The manifest asks for NOTHING beyond being installed: no permissions, share
 * target, or protocol or file handlers. Keep it that way.
 */
import type { MetadataRoute } from 'next';
import { APP_BACKGROUND } from '@/lib/theme';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'RoGin — Gin Recipe Builder',
    short_name: 'RoGin',
    description: 'Build, tweak, and log your homemade gin recipes',
    lang: 'en',
    dir: 'ltr',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    theme_color: APP_BACKGROUND,
    background_color: APP_BACKGROUND,
    icons: [
      { src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/pwa-maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
