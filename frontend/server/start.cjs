const express = require('express');
const path = require('node:path');
const { handler } = require('../server-dist/render.cjs');
const app = express();
app.use(express.static(path.resolve(__dirname, '../build'), { redirect: false }));
app.get('*', handler);
const port = process.env.PORT || 3000;
app.listen(port, () => console.log('SSR listening on http://localhost:' + port));
