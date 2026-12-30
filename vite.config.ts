import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

// AppDeploy sets this and provides `@appdeploy/client` itself at runtime.
const isAppDeploy = Boolean(process.env.APPDEPLOY_VITE_OUT_DIR);

export default defineConfig({
  base: './',
  resolve: {
    alias: isAppDeploy
      ? {}
      : {
          '@appdeploy/client': fileURLToPath(
            new URL('./src/appdeploy-client.js', import.meta.url)
          ),
        },
  },
  build: {
    outDir: process.env.APPDEPLOY_VITE_OUT_DIR || 'dist',
    sourcemap:
      process.env.APPDEPLOY_VITE_SOURCEMAP === 'hidden' ? 'hidden' : false,
    target: ['chrome87', 'edge88', 'firefox78', 'safari14'],
  },
});
