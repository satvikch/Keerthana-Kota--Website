const jimpModule = require('jimp');
const Jimp = jimpModule.Jimp || jimpModule;

async function removeCheckerboard() {
  const image = await Jimp.read('public/doctor-avatar.png');
  
  const color1 = {r: 239, g: 241, b: 242};
  const color2 = {r: 208, g: 213, b: 220};
  
  function colorDist(c1, c2) {
    return Math.sqrt(Math.pow(c1.r - c2.r, 2) + Math.pow(c1.g - c2.g, 2) + Math.pow(c1.b - c2.b, 2));
  }
  
  image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
    const r = this.bitmap.data[idx + 0];
    const g = this.bitmap.data[idx + 1];
    const b = this.bitmap.data[idx + 2];
    
    const pixelColor = {r, g, b};
    
    if (colorDist(pixelColor, color1) < 25 || colorDist(pixelColor, color2) < 25) {
      this.bitmap.data[idx + 3] = 0; // alpha
    }
  });
  
  await image.write('public/doctor-avatar-clean.png');
}

removeCheckerboard().catch(console.error);
