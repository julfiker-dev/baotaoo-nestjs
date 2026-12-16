import sharp from 'sharp';
const KB = 1024;
const COMPRESS_ABOVE = 1024 * KB;
const TARGET_SIZE = 500 * KB;
const MAX_SIZE = 1000 * KB;
const MAX_EDGE = 2560;
const MIN_EDGE_FOR_TARGET = 1600;
const MIN_EDGE = 800;
const FORMATS = {
    'image/jpeg': 'jpeg',
    'image/png': 'png',
    'image/webp': 'webp',
};
const QUALITIES = {
    jpeg: [85, 80, 75, 70],
    webp: [85, 80, 75, 70],
    png: [80],
};
function encode(input, format, edge, quality) {
    const image = sharp(input)
        .rotate()
        .resize({ width: edge, height: edge, fit: 'inside', withoutEnlargement: true });
    if (format === 'jpeg')
        return image.jpeg({ quality, mozjpeg: true }).toBuffer();
    if (format === 'png') {
        return image.png({ quality, palette: true, compressionLevel: 6, effort: 1 }).toBuffer();
    }
    return image.webp({ quality }).toBuffer();
}
export async function compressImage(input, mimetype) {
    const format = FORMATS[mimetype];
    if (!format || input.length <= COMPRESS_ABOVE)
        return input;
    const { width = MAX_EDGE, height = MAX_EDGE } = await sharp(input).metadata();
    let edge = Math.min(Math.max(width, height), MAX_EDGE);
    let best = input;
    while (true) {
        for (const quality of QUALITIES[format]) {
            const output = await encode(input, format, edge, quality);
            if (output.length < best.length)
                best = output;
            if (output.length <= TARGET_SIZE)
                return output;
        }
        const limit = edge > MIN_EDGE_FOR_TARGET ? TARGET_SIZE : MAX_SIZE;
        if (best.length <= limit || edge <= MIN_EDGE)
            return best;
        const scale = Math.min(Math.sqrt(limit / best.length) * 0.95, 0.85);
        edge = Math.max(Math.round(edge * scale), MIN_EDGE);
    }
}
//# sourceMappingURL=image-compressor.util.js.map