import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  integrations: [
    react(), 
    keystatic({
      // Dies stellt sicher, dass das virtuelle Modul die Datei im Root findet
      configPath: './keystatic.config.ts' 
    })
  ],
  vite: {
    plugins: [tailwindcss()],
    // Falls der Import oben mit '/' nicht klappt, hilft dieser Alias:
    resolve: {
      alias: {
        'virtual-root': process.cwd(),
      },
    },
  },
});