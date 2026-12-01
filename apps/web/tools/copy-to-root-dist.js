import { cpSync, existsSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const toolsDir = path.dirname(fileURLToPath(import.meta.url));
const source = path.resolve(toolsDir, '..', 'dist');
const target = path.resolve(toolsDir, '..', '..', '..', 'dist');

if (!existsSync(source)) {
	console.error(`Build output not found: ${source}`);
	process.exit(1);
}

rmSync(target, { recursive: true, force: true });
cpSync(source, target, { recursive: true });
console.log(`Copied build output to ${target}`);
