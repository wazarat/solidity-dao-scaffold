#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const https = require('https');

const CACHE_DIR = path.join(__dirname, '..', 'ethskills_cache');
const SLEEP_DURATION = 1000;
const DEFAULT_URL = 'https://ethskills.com/SKILL.md';

const colors = {
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  reset: '\x1b[0m'
};

function log(color, prefix, message) {
  console.log(`${color}${prefix}${colors.reset} ${message}`);
}

function sanitizeFilename(url) {
  return url
    .replace(/https?:\/\//, '')
    .replace(/[^a-zA-Z0-9._-]/g, '_') + '.md';
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'ETHSkills-Fetcher/1.0' } }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return fetchUrl(res.headers.location).then(resolve).catch(reject);
      }
      
      if (res.statusCode !== 200) {
        return reject(new Error(`HTTP ${res.statusCode}`));
      }
      
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function fetchAndCache(url, force = false) {
  const filename = sanitizeFilename(url);
  const filepath = path.join(CACHE_DIR, filename);
  
  if (fs.existsSync(filepath) && !force) {
    log(colors.yellow, '⏭️  Skipping (cached):', filename);
    return { success: true, cached: true };
  }
  
  log(colors.green, '📥 Fetching:', url);
  
  try {
    const content = await fetchUrl(url);
    const size = Buffer.byteLength(content, 'utf8');
    
    const metadata = [
      '<!--',
      `  Source: ${url}`,
      `  Fetched: ${new Date().toISOString()}`,
      `  Size: ${size} bytes`,
      '-->',
      '',
      content
    ].join('\n');
    
    fs.writeFileSync(filepath, metadata, 'utf8');
    log(colors.green, '✅ Saved:', `${filename} (${size} bytes)`);
    
    return { success: true, cached: false };
  } catch (error) {
    log(colors.red, '❌ Failed:', `${url} - ${error.message}`);
    return { success: false, cached: false };
  }
}

async function main() {
  const args = process.argv.slice(2);
  const force = args.includes('--force');
  const urls = args.filter(arg => arg !== '--force');
  
  if (urls.length === 0) {
    urls.push(DEFAULT_URL);
  }
  
  if (!fs.existsSync(CACHE_DIR)) {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
  }
  
  console.log('ETHSkills Fetcher');
  console.log('=================');
  console.log(`Cache directory: ${CACHE_DIR}`);
  console.log(`Force refresh: ${force}`);
  console.log(`URLs to fetch: ${urls.length}`);
  console.log('');
  
  let successCount = 0;
  let failCount = 0;
  
  for (let i = 0; i < urls.length; i++) {
    const result = await fetchAndCache(urls[i], force);
    
    if (result.success) {
      successCount++;
    } else {
      failCount++;
    }
    
    if (i < urls.length - 1) {
      console.log(`⏳ Sleeping ${SLEEP_DURATION / 1000}s to respect rate limits...`);
      await sleep(SLEEP_DURATION);
    }
  }
  
  console.log('');
  console.log('=================');
  console.log('Summary:');
  log(colors.green, '✅ Success:', successCount);
  if (failCount > 0) {
    log(colors.red, '❌ Failed:', failCount);
  }
  console.log('');
  console.log(`Cache location: ${CACHE_DIR}`);
  console.log('');
  
  if (fs.existsSync(CACHE_DIR)) {
    console.log('Cached files:');
    const files = fs.readdirSync(CACHE_DIR);
    files.forEach(file => {
      const stats = fs.statSync(path.join(CACHE_DIR, file));
      console.log(`  ${file} (${stats.size} bytes)`);
    });
  }
}

main().catch(console.error);
