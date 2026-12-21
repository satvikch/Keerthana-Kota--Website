const jimpModule = require('jimp');
const Jimp = jimpModule.Jimp || jimpModule;

async function inspect() {
  const image = await Jimp.read('public/doctor-avatar.png');
  const x = 50, y = 50;
  const idx = (y * image.bitmap.width + x) * 4;
  const r = image.bitmap.data[idx + 0];
  const g = image.bitmap.data[idx + 1];
  const b = image.bitmap.data[idx + 2];
  const a = image.bitmap.data[idx + 3];
  console.log(`Pixel ${x},${y}: rgb(${r},${g},${b},${a})`);
}
inspect().catch(console.error);
