import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from '../src/App';

export function render(url) {
  let status = 200;
  const markup = renderToString(
    <HelmetProvider>
      <StaticRouter location={url}><App onNotFound={() => { status = 404; }} /></StaticRouter>
    </HelmetProvider>
  );
  // React 19 hoists document metadata and image preloads before the app.
  const head = markup.match(/^(?:<title>.*?<\/title>|<(?:meta|link)\b[^>]*>)+/s)?.[0] || '';
  const html = HTML_TEMPLATE
    .replace('</head>', () => head + '</head>')
    .replace('<div id="root"></div>', () => '<div id="root">' + markup.slice(head.length) + '</div>');
  return { html, status };
}

export function handler(req, res) {
  const { html, status } = render(req.url);
  res.writeHead(status, {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'private, no-store'
  });
  res.end(html);
}
