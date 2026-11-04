const fs = require('fs');
const path = require('path');

// Ensure dist directory exists for Vercel legacy Vite/Other presets
if (!fs.existsSync('dist')) {
  fs.mkdirSync('dist', { recursive: true });
}

// Copy prerendered HTML from .next/server/app into dist
const nextAppDir = path.join('.next', 'server', 'app');
if (fs.existsSync(nextAppDir)) {
  fs.cpSync(nextAppDir, 'dist', { recursive: true });
}

// Copy static assets (.next/static) into dist/_next/static
const nextStaticDir = path.join('.next', 'static');
const distStaticDir = path.join('dist', '_next', 'static');
if (fs.existsSync(nextStaticDir)) {
  fs.mkdirSync(path.dirname(distStaticDir), { recursive: true });
  fs.cpSync(nextStaticDir, distStaticDir, { recursive: true });
}

// Copy public assets into dist
if (fs.existsSync('public')) {
  fs.cpSync('public', 'dist', { recursive: true });
}

console.log('✓ Prepared dual-output for Vercel (.next and dist)');
