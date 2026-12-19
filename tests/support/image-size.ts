import { readFileSync } from 'node:fs';

export function imageSize(path: string) {
  const data = readFileSync(path);
  if (
    data.toString('ascii', 0, 4) === 'RIFF' &&
    data.toString('ascii', 8, 12) === 'WEBP'
  ) {
    const chunk = data.toString('ascii', 12, 16);
    if (chunk === 'VP8X') {
      return {
        width: 1 + data.readUIntLE(24, 3),
        height: 1 + data.readUIntLE(27, 3)
      };
    }
    if (chunk === 'VP8L') {
      const bits = data.readUInt32LE(21);
      return {
        width: 1 + (bits & 0x3fff),
        height: 1 + ((bits >> 14) & 0x3fff)
      };
    }
    return {
      width: data.readUInt16LE(26) & 0x3fff,
      height: data.readUInt16LE(28) & 0x3fff
    };
  }
  if (data.readUInt32BE(0) === 0x89504e47) {
    return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
  }
  if (data.readUInt16BE(0) === 0xffd8) {
    let offset = 2;
    while (offset < data.length) {
      const marker = data.readUInt16BE(offset);
      const length = data.readUInt16BE(offset + 2);
      if (marker >= 0xffc0 && marker <= 0xffc3) {
        return {
          width: data.readUInt16BE(offset + 7),
          height: data.readUInt16BE(offset + 5)
        };
      }
      offset += 2 + length;
    }
  }
  throw new Error(`Unsupported image format: ${path}`);
}
