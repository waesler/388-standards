import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dirname = typeof __dirname !== 'undefined'
  ? __dirname
  : path.dirname(fileURLToPath(import.meta.url));

function requireFavicon() {
  return {
    name: 'require-favicon',
    configureServer() {
      // dev server startup
      // const ok = hasFavicon();
      // if (!ok) throwFaviconError();
    },
    buildStart() {
      const ok = hasFavicon();
      if (!ok) throwFaviconError();
    }
  };
  function hasFavicon() {
    const files = [
      'public/favicon.ico',
      'public/favicon.png',
      'src/assets/favicon.ico',
      'src/assets/favicon.png'
    ];
    return files.some(f => fs.existsSync(path.resolve(f)));
  }
  function throwFaviconError() {
    const msg = [
      'No favicon found.',
      'Add one of: public/favicon.{ico,png} or src/assets/favicon.{ico,png}'
    ].join(' ');
    console.error('\n❌ ' + msg + '\n');
    throw new Error(msg);
  }
}

export default defineConfig({
  plugins: [vue(), tailwindcss(), requireFavicon()],
  resolve: {
    alias: [
      { find: "@", replacement: path.resolve(dirname, "./src") }
    ]
  }
});
