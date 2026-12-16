import { promises as fs } from 'node:fs';
import path from 'node:path';

const DATA_DIR = path.resolve(process.cwd(), 'data');

const ALLOWED_FILES = new Set([
  'submissions.json',
  'answers.json',
  'clues.json',
]);

function resolveSafeDataPath(filename: string): string {
  if (!ALLOWED_FILES.has(filename)) {
    throw new Error('Disallowed data filename.');
  }
  const resolved = path.resolve(DATA_DIR, filename);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Resolved path escapes data directory.');
  }
  return resolved;
}

export async function readDataJson<T>(filename: string, fallback: T): Promise<T> {
  const filePath = resolveSafeDataPath(filename);
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw) as T;
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === 'ENOENT') {
      return fallback;
    }
    throw err;
  }
}

export async function writeDataJsonAtomic(
  filename: string,
  value: unknown
): Promise<void> {
  const filePath = resolveSafeDataPath(filename);
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tempPath = path.resolve(
    DATA_DIR,
    `.${filename}.${process.pid}.${Date.now()}.tmp`
  );
  if (!tempPath.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Temp path escapes data directory.');
  }
  const payload = JSON.stringify(value, null, 2) + '\n';
  await fs.writeFile(tempPath, payload, 'utf8');
  await fs.rename(tempPath, filePath);
}

export function isLocalJsonWriteEnabled(): boolean {
  return (
    process.env.NODE_ENV !== 'production' ||
    process.env.ENABLE_LOCAL_JSON_WRITE === 'true'
  );
}
