import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: { include: ['tests/**/*.test.ts'] },
  server: { host: '0.0.0.0', port: 3000, strictPort: true },
});
