const fs = require('fs');
const path = require('path');
const os = require('os');

const DATA_DIR = path.join(__dirname, '..', 'data');
const TMP_DIR = path.join(os.tmpdir(), 'neptune-data');
const IS_SERVERLESS = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);

const memoryCache = new Map();

function ensureTmpDir() {
  try {
    if (!fs.existsSync(TMP_DIR)) {
      fs.mkdirSync(TMP_DIR, { recursive: true });
    }
  } catch (e) {}
}

function readJson(filename, fallback = []) {
  const seedPath = path.join(DATA_DIR, filename);

  if (IS_SERVERLESS) {
    const tmpPath = path.join(TMP_DIR, filename);
    try {
      if (fs.existsSync(tmpPath)) {
        const parsed = JSON.parse(fs.readFileSync(tmpPath, 'utf8'));
        memoryCache.set(filename, parsed);
        return parsed;
      }
    } catch (e) {}

    if (memoryCache.has(filename)) {
      return memoryCache.get(filename);
    }

    try {
      if (fs.existsSync(seedPath)) {
        const parsed = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
        memoryCache.set(filename, parsed);
        return parsed;
      }
    } catch (e) {
      console.error(`Error al leer seed ${filename}:`, e);
    }
    return fallback;
  }

  try {
    if (!fs.existsSync(seedPath)) return fallback;
    return JSON.parse(fs.readFileSync(seedPath, 'utf8'));
  } catch (e) {
    console.error(`Error al leer ${filename}:`, e);
    return fallback;
  }
}

function writeJson(filename, data) {
  memoryCache.set(filename, data);
  const serialized = JSON.stringify(data, null, 2);

  if (IS_SERVERLESS) {
    try {
      ensureTmpDir();
      fs.writeFileSync(path.join(TMP_DIR, filename), serialized, 'utf8');
    } catch (e) {
      console.warn(`Aviso serverless escribiendo ${filename} en /tmp:`, e.message);
    }
    return true;
  }

  try {
    fs.writeFileSync(path.join(DATA_DIR, filename), serialized, 'utf8');
    return true;
  } catch (e) {
    console.warn(`Fallback en memoria para ${filename}:`, e.message);
    return true;
  }
}

module.exports = { readJson, writeJson };
