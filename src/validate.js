'use strict';

const TASK_FIELDS = ['title', 'description', 'status', 'dueDate'];
const STATUSES = new Set(['todo', 'in-progress', 'done']);

function isCalendarDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year
    && date.getUTCMonth() === month - 1
    && date.getUTCDate() === day;
}

function validateTask(input, { partial = false } = {}) {
  const details = [];
  const data = {};

  for (const field of TASK_FIELDS) {
    const present = Object.hasOwn(input, field);
    if (!present) {
      if (!partial && field !== 'description') {
        details.push({ field, message: 'This field is required' });
      }
      continue;
    }

    const value = input[field];
    if (field === 'title') {
      if (typeof value !== 'string') {
        details.push({ field, message: 'Must be a string' });
      } else if (value.length < 1 || value.length > 100) {
        details.push({ field, message: 'Must contain 1 to 100 characters' });
      } else {
        data[field] = value;
      }
    } else if (field === 'description') {
      if (typeof value !== 'string') {
        details.push({ field, message: 'Must be a string' });
      } else {
        data[field] = value;
      }
    } else if (field === 'status') {
      if (typeof value !== 'string' || !STATUSES.has(value)) {
        details.push({ field, message: 'Must be one of: todo, in-progress, done' });
      } else {
        data[field] = value;
      }
    } else if (field === 'dueDate') {
      if (typeof value !== 'string' || !isCalendarDate(value)) {
        details.push({ field, message: 'Must be a valid date in YYYY-MM-DD format' });
      } else {
        data[field] = value;
      }
    }
  }

  return { valid: details.length === 0, data, details };
}

module.exports = { validateTask };
