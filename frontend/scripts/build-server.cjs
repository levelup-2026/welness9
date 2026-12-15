const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');

const template = fs.readFileSync('build/index.html', 'utf8');
if (!template.includes('<div id="root"></div>')) throw Error('Missing React mount point');

esbuild.buildSync({
  entryPoints: ['server/render.jsx'],
  outfile: 'server-dist/render.cjs',
  platform: 'node',
  target: 'node18',
  bundle: true,
  jsx: 'automatic',
  alias: { '@': path.resolve('src') },
  loader: { '.js': 'jsx', '.css': 'empty' },
  define: {
    'process.env.NODE_ENV': '"production"',
    HTML_TEMPLATE: JSON.stringify(template)
  }
});
// Keep the static host from serving an empty shell at /.
fs.renameSync('build/index.html', 'server-dist/index.html');
