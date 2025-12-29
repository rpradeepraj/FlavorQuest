import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    base: '/FlavorQuest/',
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [react()],
    define: {
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            // Split vendor chunks
            'vendor-react': ['react', 'react-dom', 'react-router-dom'],
            'vendor-firebase': ['firebase/app', 'firebase/auth'],
            // Split recipe data into separate chunk
            'recipe-data': [
              './data/recipes/breakfast.ts',
              './data/recipes/lunch.ts',
              './data/recipes/dinner.ts',
              './data/recipes/snacks.ts',
              './data/recipes/sweets.ts',
              './data/recipes/healthy.ts',
            ],
          },
        },
      },
      chunkSizeWarningLimit: 600, // Increase limit slightly
    },
  };
});
