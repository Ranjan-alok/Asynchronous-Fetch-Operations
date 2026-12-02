import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig(({ mode }) => {
  // Load all variables so non-VITE variables can also configure the Vite server.
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react()],

    // Set this to the deployment sub-path when hosting below the domain root.
    base: env.VITE_BASE_PATH || '/',

    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },

    server: {
      port: 5173,
      strictPort: true,
      proxy: {
        '/api': {
          target: env.API_PROXY_TARGET || 'http://localhost:3000',
          changeOrigin: true,
        },
      },
    },

    preview: {
      port: 4173,
      strictPort: true,
    },

    publicDir: 'public',

    // Add non-standard file types that should be imported as assets.
    assetsInclude: ['**/*.glb', '**/*.gltf'],

    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      target: 'es2022',
      minify: 'oxc',
      cssCodeSplit: true,
      assetsInlineLimit: 4096,
      sourcemap: mode === 'development',
      chunkSizeWarningLimit: 1000,
      emptyOutDir: true,
    },
  };
});
