import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('./ParamedicsLab-GitHub/', import.meta.url)));
await import('./ParamedicsLab-GitHub/build.mjs');
