import { defineConfig } from 'vite';

export default defineConfig({
  assetsInclude: ['**/*.png', '**/*.jpg', '**/*.webp', '**/*.mp3', '**/*.ogg'],
  build: {
    target: 'esnext',
    assetsInlineLimit: 0,
  },
});
