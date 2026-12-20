'use strict';

const http = require('node:http');
const { route } = require('./router');
const { sendJson } = require('./utils');

const server = http.createServer((req, res) => {
  const startedAt = process.hrtime.bigint();

  res.on('finish', () => {
    const elapsedMs = Number(process.hrtime.bigint() - startedAt) / 1_000_000;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} - ${elapsedMs.toFixed(2)}ms`);
  });

  Promise.resolve()
    .then(() => route(req, res))
    .catch((error) => {
      if (res.headersSent) {
        res.destroy();
        return;
      }
      const status = error.status || 500;
      const message = status === 500 ? 'Internal server error' : error.message;
      sendJson(res, status, { error: { status, message } });
    });
});

const port = process.env.PORT || 3000;
server.listen(port, () => {
  console.log(`Task API listening on port ${port}`);
});

module.exports = server;
