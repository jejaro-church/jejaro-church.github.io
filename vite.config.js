import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' — 상대 경로로 빌드해서 어느 주소(예: https://jejaro.github.io/church/,
// https://levelup233.github.io/jejaro/, 개인 도메인)에 올려도 그대로 동작합니다.
export default defineConfig({
  base: './',
  plugins: [react()],
});
