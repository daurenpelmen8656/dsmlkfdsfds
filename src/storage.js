'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');

const DATA_DIRECTORY = path.join(__dirname, '..', 'data');
const DATA_FILE = path.join(DATA_DIRECTORY, 'tasks.json');

async function ensureDataFile() {
  await fs.mkdir(DATA_DIRECTORY, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    try {
      await fs.writeFile(DATA_FILE, '[]\n', { flag: 'wx', encoding: 'utf8' });
    } catch (writeError) {
      if (writeError.code !== 'EEXIST') throw writeError;
    }
  }
}

async function readAll() {
  await ensureDataFile();
  const contents = await fs.readFile(DATA_FILE, 'utf8');
  const records = JSON.parse(contents);
  if (!Array.isArray(records)) {
    throw new Error('Task data must be a JSON array');
  }
  return records;
}

async function writeAll(records) {
  await ensureDataFile();
  await fs.writeFile(DATA_FILE, `${JSON.stringify(records, null, 2)}\n`, 'utf8');
}

module.exports = { readAll, writeAll };
