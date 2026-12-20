'use strict';

const handlers = require('./handlers');
const { sendJson } = require('./utils');

const TASK_ID_PATH = /^\/api\/tasks\/([^/]+)$/;

function methodNotAllowed(res, methods) {
  sendJson(res, 405, {
    error: { status: 405, message: 'Method not allowed' },
  }, { Allow: methods.join(', ') });
}

async function route(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const { pathname } = url;

  if (pathname === '/') {
    if (req.method === 'GET') return handlers.getRoot(req, res, url);
    return methodNotAllowed(res, ['GET']);
  }

  if (pathname === '/api/tasks') {
    if (req.method === 'GET') return handlers.listTasks(req, res, url);
    if (req.method === 'POST') return handlers.createTask(req, res, url);
    return methodNotAllowed(res, ['GET', 'POST']);
  }

  const match = pathname.match(TASK_ID_PATH);
  if (match) {
    let id;
    try {
      id = decodeURIComponent(match[1]);
    } catch {
      sendJson(res, 400, { error: { status: 400, message: 'Invalid task id' } });
      return;
    }
    const params = { id };
    if (req.method === 'GET') return handlers.getTask(req, res, url, params);
    if (req.method === 'PUT') return handlers.replaceTask(req, res, url, params);
    if (req.method === 'PATCH') return handlers.updateTask(req, res, url, params);
    if (req.method === 'DELETE') return handlers.deleteTask(req, res, url, params);
    return methodNotAllowed(res, ['GET', 'PUT', 'PATCH', 'DELETE']);
  }

  sendJson(res, 404, {
    error: { status: 404, message: 'Route not found' },
  });
}

module.exports = { route };
