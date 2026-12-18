import fs from 'fs';
import path from 'path';
import { resolveApiBaseUrl } from './config';

describe('resolveApiBaseUrl', () => {
  test('defaults to the local backend when unset or empty', () => {
    expect(resolveApiBaseUrl(undefined)).toBe('http://localhost:8080');
    expect(resolveApiBaseUrl('')).toBe('http://localhost:8080');
  });

  test('drops a trailing slash so paths do not double up', () => {
    expect(resolveApiBaseUrl('https://api.example.com/')).toBe('https://api.example.com');
  });

  test('keeps an address that has no trailing slash', () => {
    expect(resolveApiBaseUrl('https://api.example.com')).toBe('https://api.example.com');
  });
});

test('no source file hard-codes the old Railway backend', () => {
  const files = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(js|jsx)$/.test(entry.name) && full !== __filename) files.push(full);
    }
  };
  walk(__dirname);
  const offenders = files.filter((f) => fs.readFileSync(f, 'utf8').includes('railway.app'));
  expect(offenders.map((f) => path.relative(__dirname, f))).toEqual([]);
});
