#!/usr/bin/env node

'use strict';

const fs = require('fs');
const path = require('path');
const { rebuildSlides } = require('./rebuild-slides.cjs');

const ROOT = path.join(__dirname, '..');
const SLIDES_DIR = path.join(ROOT, 'slides');

function parseArgs() {
  const args = process.argv.slice(2);
  let title, after;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--title') title = args[++i];
    else if (args[i] === '--after') after = parseInt(args[++i], 10);
  }
  if (!title || isNaN(after)) {
    console.error('Usage: node ./scripts/create-slide.cjs --title "My Title" --after 24');
    process.exit(1);
  }
  return { title, after };
}

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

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
  const { title, after } = parseArgs();
  const slug = slugify(title);

  const slides = getSlides();

  // Rename slides with num >= after in reverse order to avoid conflicts
  const toRename = slides.filter(s => s.num >= after).reverse();
  for (const { file, num } of toRename) {
    const rest = file.replace(/^\d+-/, '');
    const newFile = `${pad(num + 1)}-${rest}`;
    fs.renameSync(path.join(SLIDES_DIR, file), path.join(SLIDES_DIR, newFile));
    console.log(`  ${file} → ${newFile}`);
  }

  // Create new slide file
  const newFile = `${pad(after)}-${slug}.md`;
  fs.writeFileSync(path.join(SLIDES_DIR, newFile), `# ${title}\n`);
  console.log(`  Created slides/${newFile}`);

  rebuildSlides();
}

main();
