#!/usr/bin/env node

'use strict';

const fs = require('fs');
const path = require('path');
const { rebuildSlides } = require('./rebuild-slides.cjs');

const ROOT = path.join(__dirname, '..');
const SLIDES_DIR = path.join(ROOT, 'slides');

function pad(n) {
  return String(n).padStart(2, '0');
}

function getSlides() {
  return fs.readdirSync(SLIDES_DIR)
    .filter(f => /^\d{2}-.*\.md$/.test(f))
    .map(f => ({ file: f, num: parseInt(f, 10) }))
    .sort((a, b) => a.num - b.num);
}

function main() {
  const target = parseInt(process.argv[2], 10);
  if (isNaN(target)) {
    console.error('Usage: node ./scripts/delete-slide.cjs <number>');
    process.exit(1);
  }

  const slides = getSlides();
  const toDelete = slides.find(s => s.num === target);
  if (!toDelete) {
    console.error(`No slide with number ${pad(target)} found in slides/`);
    process.exit(1);
  }

  // Delete the target slide
  fs.unlinkSync(path.join(SLIDES_DIR, toDelete.file));
  console.log(`  Deleted slides/${toDelete.file}`);

  // Rename subsequent slides downward in ascending order to avoid conflicts
  const toRename = slides.filter(s => s.num > target);
  for (const { file, num } of toRename) {
    const rest = file.replace(/^\d+-/, '');
    const newFile = `${pad(num - 1)}-${rest}`;
    fs.renameSync(path.join(SLIDES_DIR, file), path.join(SLIDES_DIR, newFile));
    console.log(`  ${file} → ${newFile}`);
  }

  rebuildSlides();
}

main();
