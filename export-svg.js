const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

async function exportPngs() {
  const svgPath = path.resolve(__dirname, 'kwork-portfolio-mockup.svg');
  if (!fs.existsSync(svgPath)) {
    throw new Error('SVG not found at ' + svgPath);
  }
  const svgBuffer = await fs.promises.readFile(svgPath);

  const outputs = [
    { file: path.resolve(__dirname, 'kwork-portfolio-mockup.png'), width: 1600 },
    { file: path.resolve(__dirname, 'kwork-portfolio-mockup@2x.png'), width: 3200 }
  ];

  for (const out of outputs) {
    await sharp(svgBuffer, { density: 300 })
      .resize({ width: out.width })
      .png({ quality: 90, compressionLevel: 9, adaptiveFiltering: true })
      .toFile(out.file);
    console.log('Created', out.file);
  }
}

exportPngs().catch((err) => {
  console.error(err);
  process.exit(1);
});
