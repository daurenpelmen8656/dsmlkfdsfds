'use strict';

const { randomUUID } = require('node:crypto');
const { readAll, writeAll } = require('./storage');
const { sendJson, parseBody } = require('./utils');
const { validateTask } = require('./validate');

function sendValidationError(res, details) {
  sendJson(res, 400, {
    error: { status: 400, message: 'Validation failed', details },
  });
}

function notFound(res) {
  sendJson(res, 404, {
    error: { status: 404, message: 'Task not found' },
  });
}

async function getRoot(_req, res) {
  sendJson(res, 200, {
    data: {
      fullName: 'Yeskuatov Dauren',
      group: 'SE-2535',
      variant: 0,
      resource: 'tasks',
      endpoints: [
        'GET /',
        'GET /api/tasks',
        'GET /api/tasks/:id',
        'POST /api/tasks',
        'PUT /api/tasks/:id',
        'PATCH /api/tasks/:id',
        'DELETE /api/tasks/:id',
      ],
    },
  });
}

async function listTasks(_req, res, url) {
  let tasks = await readAll();
  const status = url.searchParams.get('status');
  if (status !== null) {
    const wanted = status.toLowerCase();
    tasks = tasks.filter((task) => typeof task.status === 'string' && task.status.toLowerCase() === wanted);
  }
  sendJson(res, 200, { count: tasks.length, data: tasks });
}

async function getTask(_req, res, _url, { id }) {
  const tasks = await readAll();
  const task = tasks.find((item) => item.id === id);
  if (!task) return notFound(res);
  sendJson(res, 200, { data: task });
}

async function createTask(req, res) {
  const input = await parseBody(req);
  const result = validateTask(input);
  if (!result.valid) return sendValidationError(res, result.details);

  const now = new Date().toISOString();
  const task = {
    id: randomUUID(),
    ...result.data,
    createdAt: now,
    updatedAt: now,
  };
  const tasks = await readAll();
  tasks.push(task);
  await writeAll(tasks);
  sendJson(res, 201, { data: task }, { Location: `/api/tasks/${task.id}` });
}

async function replaceTask(req, res, _url, { id }) {
  const tasks = await readAll();
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return notFound(res);

  const input = await parseBody(req);
  const result = validateTask(input);
  if (!result.valid) return sendValidationError(res, result.details);

  const existing = tasks[index];
  tasks[index] = {
    id: existing.id,
    ...result.data,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };
  await writeAll(tasks);
  sendJson(res, 200, { data: tasks[index] });
}

async function updateTask(req, res, _url, { id }) {
  const tasks = await readAll();
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return notFound(res);

  const input = await parseBody(req);
  const result = validateTask(input, { partial: true });
  if (!result.valid) return sendValidationError(res, result.details);

  tasks[index] = {
    ...tasks[index],
    ...result.data,
    updatedAt: new Date().toISOString(),
  };
  await writeAll(tasks);
  sendJson(res, 200, { data: tasks[index] });
}

async function deleteTask(_req, res, _url, { id }) {
  const tasks = await readAll();
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return notFound(res);
  tasks.splice(index, 1);
  await writeAll(tasks);
  res.writeHead(204);
  res.end();
}

module.exports = {
  getRoot,
  listTasks,
  getTask,
  createTask,
  replaceTask,
  updateTask,
  deleteTask,
};
