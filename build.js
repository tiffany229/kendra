const fs = require('fs');
const path = require('path');

const dist = path.join(__dirname, 'dist');
if (fs.existsSync(dist)) {
  fs.rmSync(dist, { recursive: true, force: true });
}
fs.mkdirSync(dist, { recursive: true });

// Copy essential static assets
const filesToCopy = ['index.html', 'styles.css', 'script.js'];
filesToCopy.forEach(file => {
  const src = path.join(__dirname, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(dist, file));
  }
});

// Copy images directory
const imagesSrc = path.join(__dirname, 'images');
const imagesDist = path.join(dist, 'images');
if (fs.existsSync(imagesSrc)) {
  fs.cpSync(imagesSrc, imagesDist, { recursive: true });
}

console.log('Build complete: assets successfully staged to dist/');
