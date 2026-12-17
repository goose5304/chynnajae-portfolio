import { existsSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { sitePath } from './site-path';

export async function artwork(src: string) {
  const preview = src.replace(/\.webp$/, '-preview.webp');
  const { autoOrient: { width, height } } = await sharp(join('public', src)).metadata();
  return {
    src: sitePath(src),
    preview: sitePath(existsSync(join('public', preview)) ? preview : src),
    width,
    height
  };
}
