import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

if (existsSync(inputDir)) {
  for (const fileName of readdirSync(inputDir).sort()) {
    const data = readFileSync(join(inputDir, fileName));
    for (let index = 0; index < data.length; index++) {
      const value = data[index];
      if ((value & 223) >= 65 && (value & 223) <= 90) {
        data[index] = value ^ 32;
      }
    }
    writeFileSync(join(outputDir, fileName.slice(0, -2) + 'out'), data);
  }
}
