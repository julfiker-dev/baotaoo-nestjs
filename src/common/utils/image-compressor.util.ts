import sharp from 'sharp';

const KB = 1024;
const COMPRESS_ABOVE = 1024 * KB; // only images bigger than 1 MB are touched
const TARGET_SIZE = 500 * KB; // aim: 500 KB or less
const MAX_SIZE = 1000 * KB; // hard limit: never above 1000 KB
const MAX_EDGE = 2560; // longest side, in px
const MIN_EDGE_FOR_TARGET = 1600; // don't shrink below this just to reach 500 KB
const MIN_EDGE = 800; // absolute floor while enforcing the 1000 KB limit

type Format = 'jpeg' | 'png' | 'webp';
const FORMATS: Record<string, Format> = {
  'image/jpeg': 'jpeg',
  'image/png': 'png',
  'image/webp': 'webp',
};

// Below 70 artefacts start to show. PNG palette quality barely changes the size,
// so one step is enough there (each PNG encode is the slow one).
const QUALITIES: Record<Format, number[]> = {
  jpeg: [85, 80, 75, 70],
  webp: [85, 80, 75, 70],
  png: [80],
};

/** Re-encodes the image in its own format (so the file extension stays valid). */
function encode(input: Buffer, format: Format, edge: number, quality: number) {
  const image = sharp(input)
    .rotate() // apply EXIF orientation before metadata is stripped
    .resize({ width: edge, height: edge, fit: 'inside', withoutEnlargement: true });

  if (format === 'jpeg') return image.jpeg({ quality, mozjpeg: true }).toBuffer();
  if (format === 'png') {
    return image.png({ quality, palette: true, compressionLevel: 6, effort: 1 }).toBuffer();
  }
  return image.webp({ quality }).toBuffer();
}

/**
 * Shrinks images above 1 MB to ≤ 500 KB while keeping them sharp:
 * 1. lower quality step by step (down to 70),
 * 2. then scale down (not below 1600 px) until it fits 500 KB,
 * 3. if 500 KB isn't reachable without visible damage, accept up to 1000 KB.
 * GIFs, unknown types and images ≤ 1 MB are returned unchanged.
 */
export async function compressImage(input: Buffer, mimetype: string): Promise<Buffer> {
  const format = FORMATS[mimetype];
  if (!format || input.length <= COMPRESS_ABOVE) return input;

  const { width = MAX_EDGE, height = MAX_EDGE } = await sharp(input).metadata();
  let edge = Math.min(Math.max(width, height), MAX_EDGE);
  let best = input;

  while (true) {
    for (const quality of QUALITIES[format]) {
      const output = await encode(input, format, edge, quality);
      if (output.length < best.length) best = output;
      if (output.length <= TARGET_SIZE) return output;
    }

    // Still above 500 KB at the lowest quality: keep it if ≤ 1000 KB and already small.
    const limit = edge > MIN_EDGE_FOR_TARGET ? TARGET_SIZE : MAX_SIZE;
    if (best.length <= limit || edge <= MIN_EDGE) return best;

    // File size follows pixel area, so jump straight to the edge that should fit.
    const scale = Math.min(Math.sqrt(limit / best.length) * 0.95, 0.85);
    edge = Math.max(Math.round(edge * scale), MIN_EDGE);
  }
}
