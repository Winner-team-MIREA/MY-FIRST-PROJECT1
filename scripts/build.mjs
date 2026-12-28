import { copyFile, mkdir } from 'node:fs/promises';

const source = new URL('../site/', import.meta.url);
const output = new URL('../dist/', import.meta.url);

await mkdir(output, { recursive: true });
for (const file of ['index.html', 'styles.css']) {
  await copyFile(new URL(file, source), new URL(file, output));
}
