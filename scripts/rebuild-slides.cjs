#!/usr/bin/env node

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SLIDES_DIR = path.join(ROOT, 'slides');
const SLIDES_MD = path.join(ROOT, 'slides.md');

function extractHeader(content) {
  const idx = content.indexOf('\n---\nsrc:');
  if (idx === -1) throw new Error('Could not find any src: block in slides.md');
  return content.slice(0, idx);
}

function rebuildSlides() {
  const slides = fs.readdirSync(SLIDES_DIR)
    .filter(f => /^\d{2}-.*\.md$/.test(f))
    .sort();

  const slidesMd = fs.readFileSync(SLIDES_MD, 'utf8');
  const header = extractHeader(slidesMd);
  const srcBlocks = slides.map(f => `\n---\nsrc: ./slides/${f}\n---\n`).join('');

  fs.writeFileSync(SLIDES_MD, header + srcBlocks);
  console.log(`  Updated slides.md (${slides.length} slides total)`);
}

module.exports = { rebuildSlides };

if (require.main === module) {
  rebuildSlides();
}
