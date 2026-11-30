const fs = require('fs');
const path = require('path');

const targets = ['dist', 'public'];

targets.forEach(targetName => {
  const targetDir = path.join(__dirname, targetName);
  if (fs.existsSync(targetDir)) {
    fs.rmSync(targetDir, { recursive: true, force: true });
  }
  fs.mkdirSync(targetDir, { recursive: true });

  // Copy essential static assets
  const filesToCopy = ['index.html', 'styles.css', 'script.js'];
  filesToCopy.forEach(file => {
    const src = path.join(__dirname, file);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(targetDir, file));
    }
  });

  // Copy images directory
  const imagesSrc = path.join(__dirname, 'images');
  const imagesTarget = path.join(targetDir, 'images');
  if (fs.existsSync(imagesSrc)) {
    fs.cpSync(imagesSrc, imagesTarget, { recursive: true });
  }
});

console.log('Build complete: assets successfully staged to dist/ and public/');
