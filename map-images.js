#!/usr/bin/env node
/**
 * map-images.js
 * Reads menu.json, creates assets/ folder, and copies/maps images from images/ folder
 * to match the filenames specified in menu.json
 */

const fs = require('fs');
const path = require('path');

// Paths
const PROJECT_ROOT = __dirname;
const MENU_JSON = path.join(PROJECT_ROOT, 'menu.json');
const IMAGES_DIR = path.join(PROJECT_ROOT, 'images');
const ASSETS_DIR = path.join(PROJECT_ROOT, 'assets');

// slug function (matches the JS loader)
function slug(s) {
  return (s || '').toString().toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// find best match for a filename in images/ directory
function findBestMatch(targetFilename, availableFiles) {
  const targetBase = path.basename(targetFilename, path.extname(targetFilename));
  const targetSlug = slug(targetBase);
  
  // Try exact match first (case-insensitive)
  for (const file of availableFiles) {
    const fileBase = path.basename(file, path.extname(file));
    if (fileBase.toLowerCase() === targetBase.toLowerCase()) {
      return file;
    }
  }
  
  // Try slug match
  for (const file of availableFiles) {
    const fileBase = path.basename(file, path.extname(file));
    if (slug(fileBase) === targetSlug) {
      return file;
    }
  }
  
  // Try partial match (target slug contained in file slug)
  for (const file of availableFiles) {
    const fileBase = path.basename(file, path.extname(file));
    const fileSlug = slug(fileBase);
    if (fileSlug.includes(targetSlug) || targetSlug.includes(fileSlug)) {
      return file;
    }
  }
  
  return null;
}

// Main
(async function main() {
  console.log('🔍 Reading menu.json...');
  const menuData = JSON.parse(fs.readFileSync(MENU_JSON, 'utf-8'));
  
  // Extract unique image paths from menu.json
  const imagePaths = new Set();
  menuData.forEach(item => {
    if (item.img && item.img.startsWith('assets/')) {
      imagePaths.add(item.img);
    }
  });
  
  console.log(` Found ${imagePaths.size} unique image references in menu.json`);
  
  // Create assets or directory if it doesn't exist
  if (!fs.existsSync(ASSETS_DIR)) {
    fs.mkdirSync(ASSETS_DIR, { recursive: true });
    console.log(' Created assets/ directory');
  } else {
    console.log(' assets/ directory already exists');
  }
  
  // Get list of files in images/directory
  const availableImages = fs.readdirSync(IMAGES_DIR)
    .filter(f => /\.(jpg|jpeg|png|gif|webp)$/i.test(f));
  
  console.log(` Found ${availableImages.length} images in images/ folder`);
  console.log('');
  console.log(' Mapping and copying images...');
  console.log('─'.repeat(80));
  
  let copiedCount = 0;
  let missingCount = 0;
  const missing = [];
  
  for (const imgPath of imagePaths) {
    const targetFilename = path.basename(imgPath);
    const targetPath = path.join(ASSETS_DIR, targetFilename);
    
    // Skip if already exists
    if (fs.existsSync(targetPath)) {
      console.log(`  ${targetFilename} → already exists, skipping`);
      copiedCount++;
      continue;
    }
    
    // Try to find a matching source file
    const matchedFile = findBestMatch(targetFilename, availableImages);
    
    if (matchedFile) {
      const sourcePath = path.join(IMAGES_DIR, matchedFile);
      fs.copyFileSync(sourcePath, targetPath);
      console.log(` ${targetFilename} ← ${matchedFile}`);
      copiedCount++;
    } else {
      // No match found - use a fallback placeholder
      const fallbackSource = path.join(IMAGES_DIR, 'item1.jpg');
      if (fs.existsSync(fallbackSource)) {
        fs.copyFileSync(fallbackSource, targetPath);
        console.log(`  ${targetFilename} ← item1.jpg (fallback)`);
        copiedCount++;
      } else {
        console.log(` ${targetFilename} → NO MATCH (and no fallback available)`);
        missing.push(targetFilename);
        missingCount++;
      }
    }
  }
  
  console.log('─'.repeat(80));
  console.log('');
  console.log(`Successfully mapped/copied: ${copiedCount} images`);
  if (missingCount > 0) {
    console.log(`Missing (no match found): ${missingCount} images`);
    console.log('');
    console.log('Missing files:');
    missing.forEach(f => console.log(`   - ${f}`));
  }
  console.log('');
  console.log('Done! Your assets/ folder is ready.');
  console.log('   You can now test your menu at: http://localhost/NTU-EAT/Project%20-%20Copy/menu.html');
})();
