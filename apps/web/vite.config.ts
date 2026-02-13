import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export const alias = {
  '@': path.resolve(__dirname, 'src'),
  '@/components': path.resolve(__dirname, 'src/components'),
  '@/hooks': path.resolve(__dirname, 'src/components'),
};

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias,
  },
  server: {
    port: Number(process.env.PORT) || 3000,
    proxy: {
      '/api': `http://${process.env.API_URL}`,
    },
  },
});
