/* ZIP32 using stored entries: WebP is already compressed. */
(() => {
  const table = Uint32Array.from({ length: 256 }, (_, n) => {
    for (let i = 0; i < 8; ++i) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
    return n >>> 0;
  });
  const encoder = new TextEncoder();
  const header = (length, words) => {
    const bytes = new Uint8Array(length);
    const view = new DataView(bytes.buffer);
    for (const [pos, width, value] of words) {
      if (width === 2) view.setUint16(pos, value, true);
      else view.setUint32(pos, value, true);
    }
    return bytes;
  };
  window.makeGalleryZip = entries => {
    const data = [], directory = [];
    let offset = 0, centralSize = 0;
    for (const [name, bytes] of entries) {
      const filename = encoder.encode(name);
      let crc = 0xffffffff;
      for (const byte of bytes) crc = table[(crc ^ byte) & 255] ^ (crc >>> 8);
      crc = (crc ^ 0xffffffff) >>> 0;
      const size = bytes.length;
      const local = header(30, [[0,4,0x04034b50],[4,2,20],[6,2,0x800],[12,2,33],[14,4,crc],[18,4,size],[22,4,size],[26,2,filename.length]]);
      const central = header(46, [[0,4,0x02014b50],[4,2,20],[6,2,20],[8,2,0x800],[14,2,33],[16,4,crc],[20,4,size],[24,4,size],[28,2,filename.length],[42,4,offset]]);
      data.push(local, filename, bytes);
      directory.push(central, filename);
      offset += local.length + filename.length + size;
      centralSize += central.length + filename.length;
    }
    const end = header(22, [[0,4,0x06054b50],[8,2,entries.length],[10,2,entries.length],[12,4,centralSize],[16,4,offset]]);
    return new Blob([...data, ...directory, end], { type: 'application/zip' });
  };
})();
