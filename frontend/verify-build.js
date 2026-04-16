#!/usr/bin/env node

/**
 * Verify Build Script
 * Checks if the build is ready for deployment to cPanel
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distPath = path.join(__dirname, 'dist');
const htaccessPath = path.join(distPath, '.htaccess');
const indexPath = path.join(distPath, 'index.html');

console.log('🔍 Verifying build for cPanel deployment...\n');

let hasErrors = false;

// Check if dist folder exists
if (!fs.existsSync(distPath)) {
    console.error('❌ ERROR: dist folder not found!');
    console.error('   Run "npm run build" first\n');
    hasErrors = true;
} else {
    console.log('✅ dist folder exists');
}

// Check if index.html exists
if (!fs.existsSync(indexPath)) {
    console.error('❌ ERROR: index.html not found in dist folder!');
    console.error('   Build may have failed\n');
    hasErrors = true;
} else {
    console.log('✅ index.html exists');
}

// Check if .htaccess exists
if (!fs.existsSync(htaccessPath)) {
    console.error('❌ ERROR: .htaccess not found in dist folder!');
    console.error('   This file is required for SPA routing on Apache/cPanel');
    console.error('   Make sure frontend/public/.htaccess exists before building\n');
    hasErrors = true;
} else {
    console.log('✅ .htaccess exists');
    
    // Check .htaccess content
    const htaccessContent = fs.readFileSync(htaccessPath, 'utf8');
    if (htaccessContent.includes('RewriteEngine On') && htaccessContent.includes('index.html')) {
        console.log('✅ .htaccess has correct rewrite rules');
    } else {
        console.error('⚠️  WARNING: .htaccess may not have correct rewrite rules');
        console.error('   Check the file content\n');
    }
}

// Check for assets folder
const assetsPath = path.join(distPath, 'assets');
if (fs.existsSync(assetsPath)) {
    const files = fs.readdirSync(assetsPath);
    console.log(`✅ assets folder exists with ${files.length} files`);
} else {
    console.error('⚠️  WARNING: assets folder not found');
    console.error('   Build may be incomplete\n');
}

// Check environment variables in built files
try {
    const indexContent = fs.readFileSync(indexPath, 'utf8');
    
    // Check if it's trying to use localhost (which would be wrong for production)
    if (indexContent.includes('localhost:8000') || indexContent.includes('127.0.0.1')) {
        console.error('⚠️  WARNING: Build contains localhost URLs!');
        console.error('   Make sure your .env has production URLs before building');
        console.error('   Example: VITE_LARAVEL_API_URL=https://backend.nordsafe-ehs.com/api\n');
    } else {
        console.log('✅ No localhost URLs found in build');
    }
} catch (err) {
    console.error('⚠️  Could not verify environment variables');
}

console.log('\n' + '='.repeat(60));

if (hasErrors) {
    console.log('❌ BUILD VERIFICATION FAILED');
    console.log('   Fix the errors above before deploying\n');
    process.exit(1);
} else {
    console.log('✅ BUILD VERIFICATION PASSED');
    console.log('\n📦 Your build is ready for deployment!');
    console.log('\nNext steps:');
    console.log('1. Upload ALL files from the dist/ folder to cPanel');
    console.log('2. Make sure .htaccess is uploaded (enable "Show Hidden Files")');
    console.log('3. Test the URLs after deployment');
    console.log('\nSee CPANEL_DEPLOYMENT_CHECKLIST.md for detailed instructions\n');
}
