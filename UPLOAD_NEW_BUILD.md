# Upload New Build to cPanel - Quick Guide

## Build Information
- **Build Date**: February 18, 2026
- **New Bundle**: `index-BEcA_2wA.js`
- **New CSS**: `index-C5JCSZWO.css`
- **Build Location**: `frontend/dist/`

## What's New in This Build
✅ Cookie consent modal with NordSafe logo
✅ Country detection (stores user's country in localStorage)
✅ Cookie Settings button in footer (all languages)
✅ Fully responsive cookie modal (mobile + desktop)
✅ Improved error handling for country detection
✅ Accessibility improvements (DialogTitle for screen readers)

## Upload Instructions

### Step 1: Backup Current Files (Important!)
1. Log into cPanel
2. Go to File Manager
3. Navigate to `public_html` (or your website root)
4. Download/backup your current files (just in case)

### Step 2: Upload New Build
1. In cPanel File Manager, navigate to your website root folder
2. Delete OLD files (but keep these):
   - Keep: `.htaccess` (if you have custom rules)
   - Keep: Any backend files (if in same folder)
   - Delete: Old `assets/` folder
   - Delete: Old `index.html`

3. Upload ALL files from `frontend/dist/` folder:
   - `index.html`
   - `assets/` folder (entire folder with all files)
   - `.htaccess`
   - `robots.txt`
   - `sitemap.xml`
   - `favicon.ico`
   - `404.html`
   - Any other files in dist/

### Step 3: Verify Upload
1. Visit your website: `https://nordsafe-ehs.com`
2. Open browser DevTools (F12) → Console
3. Check for any errors
4. Test the cookie modal:
   - Should appear on first visit
   - Should show NordSafe logo
   - Should be responsive on mobile
5. Check footer for "Cookie Settings" button
6. Test country detection:
   - Open DevTools → Application → Local Storage
   - Look for `userCountry` and `userCountryCode`

### Step 4: Clear Browser Cache
After uploading, clear your browser cache or use Incognito/Private mode to see the new version.

## Files Included in This Build

### Main Files
- `index.html` - Main HTML file with new bundle references
- `assets/index-BEcA_2wA.js` - Main JavaScript bundle (998 KB)
- `assets/index-C5JCSZWO.css` - Styles (78 KB)

### Images
- `assets/nordsafe-logo-CTJRpMJA.png` - NordSafe logo (595 KB)
- `assets/partner-cloudsds-DhYm8DGZ.png` - CloudSDS partner logo
- `assets/partner-sfs-ba-D-pxBa7b.png` - SfS BA partner logo
- `assets/hero-construction-1l5s88vK.jpg` - Hero image
- `assets/payment-methods-1-B-rM4Dt9.jpg` - Payment methods image

### Configuration Files
- `.htaccess` - URL rewriting for SPA routing
- `robots.txt` - Search engine instructions
- `sitemap.xml` - Site structure for SEO
- `404.html` - Custom 404 page

## Testing Checklist

After upload, test these features:

- [ ] Homepage loads correctly
- [ ] Cookie modal appears with logo
- [ ] Cookie modal is responsive on mobile
- [ ] "Cookie Settings" button in footer works
- [ ] Country is detected and stored in localStorage
- [ ] All navigation links work
- [ ] Blog pages load correctly
- [ ] Images display properly
- [ ] No console errors

## Troubleshooting

### If cookie modal doesn't appear:
1. Clear localStorage: `localStorage.clear()`
2. Refresh the page

### If logo doesn't show:
1. Check if `assets/nordsafe-logo-CTJRpMJA.png` was uploaded
2. Check browser console for 404 errors

### If country detection fails:
1. Check browser console for API errors
2. It will fallback to "Unknown" if APIs fail
3. This is normal and won't break functionality

### If pages show 404:
1. Verify `.htaccess` file was uploaded
2. Check that mod_rewrite is enabled in cPanel

## Quick Commands for Testing

Open browser console and run:

```javascript
// View stored country
localStorage.getItem('userCountry')

// View all cookie data
console.log({
  country: localStorage.getItem('userCountry'),
  countryCode: localStorage.getItem('userCountryCode'),
  consent: localStorage.getItem('cookieConsent'),
  consentDate: localStorage.getItem('cookieConsentDate')
})

// Reopen cookie modal
window.reopenCookieSettings()

// Clear all data and test again
localStorage.clear()
location.reload()
```

## Support

If you encounter any issues:
1. Check browser console for errors
2. Verify all files were uploaded correctly
3. Clear browser cache
4. Test in incognito/private mode

---

**Build completed successfully on February 18, 2026**
