import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export const APP_INFO = Symbol('APP_INFO');
export interface AppInfo { name: string; version: string }
export function appInfoFactory(): AppInfo {
  const pkg = JSON.parse(readFileSync(resolve(process.cwd(), 'package.json'), 'utf8')) as AppInfo;
  return { name: pkg.name, version: pkg.version };
}
