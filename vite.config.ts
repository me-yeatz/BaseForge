import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    server: {
      port: 3005,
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
        external: [],
        output: {
          manualChunks: {
            'react': ['react'],
            'react-dom': ['react-dom'],
            'google-genai': ['@google/genai'],
            'openai': ['openai'],
            'huggingface': ['@huggingface/inference'],
            'xlsx': ['xlsx'],
            'jspdf': ['jspdf', 'jspdf-autotable'],
            'html2canvas': ['html2canvas']
          }
        }
      }
    }
  };
});
