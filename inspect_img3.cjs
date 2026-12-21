const jimpModule = require('jimp');
const Jimp = jimpModule.Jimp || jimpModule;

async function inspect() {
  const image = await Jimp.read('public/doctor-avatar.png');
  const colors = {};
  image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
    const a = this.bitmap.data[idx + 3];
    if (a !== 0 && a !== 255) {
      if (!colors['partial_alpha']) colors['partial_alpha'] = 0;
      colors['partial_alpha']++;
    }
    if (a === 255) {
        const r = this.bitmap.data[idx + 0];
        const g = this.bitmap.data[idx + 1];
        const b = this.bitmap.data[idx + 2];
        const hex = `${r},${g},${b}`;
        colors[hex] = (colors[hex] || 0) + 1;
    }
  });
  const sorted = Object.entries(colors).sort((a,b) => b[1] - a[1]).slice(0, 10);
  console.log('Top colors:', sorted);
}
inspect().catch(console.error);
