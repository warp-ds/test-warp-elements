import express from 'express';
import { readFile } from 'node:fs/promises';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import { renderApp } from './src/App.jsx';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('public'));

const baseCss = [
  '<link rel="stylesheet" href="https://assets.finn.no/pkg/@warp-ds/elements/2.8.2-next.6/styles.css" />',
  '<link rel="preload" href="https://assets.finn.no/pkg/@warp-ds/fonts/v1/FINNTypeAlleTegn-Light.woff2" as="font" type="font/woff2" crossorigin="" />',
  '<link rel="preload" href="https://assets.finn.no/pkg/@warp-ds/fonts/v1/FINNTypeAlleTegn-Medium.woff2" as="font" type="font/woff2" crossorigin="" />',
  '<link href="https://assets.finn.no/pkg/@warp-ds/fonts/~1/finn-no.css" rel="stylesheet" crossorigin />',
  '<link href="https://assets.finn.no/pkg/@warp-ds/css/~2/tokens/finn-no.css" rel="stylesheet" crossorigin />',
  '<link href="https://assets.finn.no/pkg/@warp-ds/css/~2/resets.css" rel="stylesheet" crossorigin />',
  '<link rel="stylesheet" href="/styles.css" />'
].join('');

app.get('*', async (req, res) => {
  const markup = renderToString(renderApp(StaticRouter, { location: req.url }));

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Warp React SSR</title>
    ${baseCss}
    <script type="module" src="https://assets.finn.no/pkg/@warp-ds/elements/2.8.2-next.6/index.js"></script>
  </head>
  <body class="warp-cloak">
    <div id="root">${markup}</div>
    <script type="module" src="/client.js"></script>
  </body>
</html>`;

  res.status(200).send(html);
});

app.listen(PORT, () => {
  console.log(`Warp React SSR running at http://localhost:${PORT}`);
});
