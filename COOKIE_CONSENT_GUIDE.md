# Cookie Consent Modal - User Guide

## Overview
The cookie consent modal appears automatically when a user first visits the website. After accepting, it won't show again unless the user wants to change their preferences.

## How to Show the Cookie Modal Again

### Method 1: Using the Footer Button (Recommended)
1. Scroll down to the footer of any page
2. Look for "Cookie Settings" (or translated version) in the Quick Links section
3. Click the button to reopen the cookie consent modal

### Method 2: Using Browser Console (For Testing)
1. Open browser developer tools (F12)
2. Go to the Console tab
3. Type: `window.reopenCookieSettings()`
4. Press Enter

### Method 3: Clear localStorage (For Testing)
1. Open browser developer tools (F12)
2. Go to the Console tab
3. Type: `localStorage.removeItem('cookieConsent')`
4. Press Enter
5. Refresh the page

## Cookie Consent Options

When the modal appears, users have three choices:

1. **Marketing and Advertising** - Accept button
   - No data sharing with third parties
   - No advertising integrations

2. **Personalization** - Accept Personalization button
   - Website personalization based on cookies
   - Activity tracking to improve services
   - No data sharing with third parties

3. **Necessary Cookies Only** - Only Necessary button
   - Minimal cookies for site functionality
   - No personalization
   - No tracking

## Cookie Policy

Users can click "Read more about our use of cookies" to view the full cookie policy with 10 sections:
1. Introduction
2. What Are Cookies?
3. Types of Cookies We Use
4. Legal Basis
5. How You Can Control Cookies
6. Third-Party Cookies
7. Data Collected
8. Retention
9. Updates
10. Contact Information

## Technical Details

- Cookie consent choice is stored in `localStorage` with key `cookieConsent`
- Values: `"all"`, `"personalized"`, or `"necessary"`
- Consent date is stored in `localStorage` with key `cookieConsentDate`
- User's country is automatically detected and stored in `localStorage`:
  - `userCountry`: Full country name (e.g., "Norway", "United States")
  - `userCountryCode`: ISO country code (e.g., "NO", "US")
- Country detection uses IP geolocation API (ipapi.co)
- Modal appears at bottom-left of the screen
- Modal is fully responsive:
  - Mobile: Stacks vertically, full width with margins
  - Tablet/Desktop: Three columns side-by-side
- Modal cannot be closed without making a choice
- Function `window.reopenCookieSettings()` is globally available

## Data Stored in localStorage

When a user interacts with the cookie consent modal, the following data is stored:

1. `cookieConsent`: User's consent choice ("all", "personalized", or "necessary")
2. `cookieConsentDate`: ISO timestamp of when consent was given
3. `userCountry`: User's country name (detected via IP)
4. `userCountryCode`: User's country code (detected via IP)

## Translations

The "Cookie Settings" button is translated in all supported languages:
- English: "Cookie Settings"
- Norwegian: "Informasjonskapselinnstillinger"
- German: "Cookie-Einstellungen"
- Danish: "Cookie-indstillinger"
- Swedish: "Cookie-inställningar"
- Finnish: "Evästeasetukset"
- French: "Paramètres des cookies"
