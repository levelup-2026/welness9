const assert = require('node:assert/strict');
const { render } = require('../server-dist/render.cjs');
for (const url of ['/', '/about-us', '/our-approach', '/privacy-policy', '/terms-conditions',
  '/refund-policy', '/confidentiality', '/contact-form', '/contact-form.html', '/missing']) {
  const { html, status } = render(url + '?test=1');
  const head = html.split('</head>')[0];
  console.log(status, url, head.match(/<title>.*?<\/title>/)?.[0]);
  assert.equal(status, url === '/missing' ? 404 : 200);
  assert.equal(head.match(/<title>/g)?.length, 1);
  assert.match(html, /<div id="root"><div class="App">/);
  if (status === 200) {
    assert.equal(head.match(/name="description"/g)?.length, 1);
    assert.ok(head.includes('href="https://www.banana.health' + url.replace('.html', '') + '"'));
  }
  if (url === '/') assert.match(html, /banana-health-home-schema/);
}
