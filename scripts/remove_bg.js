const Jimp = require('jimp');

async function removeWhiteBg() {
  try {
    const image = await Jimp.read('../assets/images/logo.png');
    console.log('Original logo loaded.');
    
    // Scan all pixels
    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
      const red   = this.bitmap.data[idx + 0];
      const green = this.bitmap.data[idx + 1];
      const blue  = this.bitmap.data[idx + 2];

      // If the pixel is very close to white, make it fully transparent.
      // E.g., red > 240, green > 240, blue > 240
      if (red > 240 && green > 240 && blue > 240) {
        this.bitmap.data[idx + 3] = 0; // Set alpha to 0
      }
    });

    await image.writeAsync('../assets/images/logo_transparent.png');
    console.log('Logo background removed successfully. Saved to ../assets/images/logo_transparent.png');
  } catch (err) {
    console.error('Error processing image:', err);
  }
}

removeWhiteBg();
