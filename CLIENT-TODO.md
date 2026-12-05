# Client Action Items

## 1. Favicon/Icon Files with Transparent Background

The current favicon and icon files (`favicon.ico`, `icon-48.png`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`) have black backgrounds.

**Required:** Replace these files in the `/public` folder with versions that have **transparent backgrounds** so they appear correctly on Google Search results and browser tabs.

### Files to Replace:
- `/public/favicon.ico` - Should have transparent background
- `/public/icon-48.png` - Should have transparent background
- `/public/icon-192.png` - Should have transparent background
- `/public/icon-512.png` - Should have transparent background
- `/public/apple-touch-icon.png` - Should have transparent background

**How to create them:**
1. Export the PAC logo with a transparent background
2. Create PNG files at the specified sizes (48x48, 192x192, 512x512, 180x180 for apple)
3. For the `.ico` file, use an online converter or image editor to convert the transparent PNG to ICO format

---

## 2. Mercedes G-Wagon Video File

The Mercedes G-Wagon reel is currently set to play on the website, but the video file is missing.

**Required:** Provide the Mercedes G-Wagon reel video file and place it at:
- `/public/videos/pac-mercedes-gwagon-reel.mp4`

The video should be:
- In MP4 format (H.264 codec recommended for web compatibility)
- Vertical/portrait orientation (9:16 aspect ratio like Instagram Reels)
- Optimized for web (compressed to reasonable file size, ideally under 10MB)
- Good quality but not too large to ensure fast loading

**Current behavior:**
- If the video file is NOT provided, it will show the static image with a link to Instagram
- Once the video file is added, it will play directly on the website with controls

---

## Changes Completed

✅ Updated Google Maps embed URL to the new link: `https://maps.app.goo.gl/AbAA6WmiStp5SnNM7`

✅ Reduced repetitive location mentions throughout the site:
- Hero section now says "Islamabad's Premier Automotive Studio" instead of full address
- Removed "I-10/3" from multiple descriptions
- Kept the full address only where it's essential (Footer, Contact Section, Schema markup)

✅ Updated Instagram Reel card to play video on-site instead of embedding Instagram iframe

✅ Set manifest background to transparent (but actual icon files still need transparent backgrounds)
