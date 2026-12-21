const jimpModule = require('jimp');
const Jimp = jimpModule.Jimp || jimpModule;

async function inspect() {
  const image = await Jimp.read('public/doctor-avatar.png');
  console.log('Image dimensions:', image.bitmap.width, 'x', image.bitmap.height);
  
  let i = 0;
  image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
    const r = this.bitmap.data[idx + 0];
    const g = this.bitmap.data[idx + 1];
    const b = this.bitmap.data[idx + 2];
    const a = this.bitmap.data[idx + 3];
    
    if (a === 0) return;
    
    if (i < 20) {
      console.log(`Pixel ${x},${y}: rgb(${r},${g},${b},${a})`);
      i++;
    }
  });
}
inspect().catch(console.error);
