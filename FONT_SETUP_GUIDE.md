# Charlotte Veronica Script Font Setup Guide

## Quick Start

Your application is **ready to use the Charlotte Veronica Script font** for handwritten signatures in the Preston & Co template. However, you need to add the actual font files.

---

## Step 1: Obtain the Font

### Option A: Commercial License (Recommended for Business)
**URL**: https://www.myfonts.com/collections/charlotte-veronica-font-grezline-studio/

- Full commercial license
- All font weights
- Professional support
- Cost: Check website for pricing

### Option B: Personal Use (Free)
**URL**: https://befonts.com/charlotte-veronica-font.html

- Free for personal projects
- Requires attribution
- Not for commercial use without license

### Option C: Alternative Sources
- **Font Bundles**: https://fontbundles.net/grezlinestudio/2342791-charlotte-veronica-font-family
- **Creative Market**: Search for "Charlotte Veronica"

---

## Step 2: Download Font Files

After purchasing/downloading, you should receive:
- `CharlotteVeronica-Script.ttf` (TrueType Font)
- `CharlotteVeronica-Script.woff` (Web Open Font Format)
- `CharlotteVeronica-Script.woff2` (Web Open Font Format 2)

**Note**: If you only receive `.ttf` or `.otf`, you'll need to convert to web formats.

---

## Step 3: Convert Fonts (If Needed)

### If you only have .TTF or .OTF files:

#### Online Converters (Easy):
1. **Transfonter** (Recommended)
   - URL: https://transfonter.org/
   - Upload your .ttf file
   - Select formats: WOFF, WOFF2
   - Download converted files

2. **CloudConvert**
   - URL: https://cloudconvert.com/ttf-to-woff
   - Convert TTF to WOFF
   - Convert TTF to WOFF2

#### Command Line (Advanced):
```bash
# Install fonttools (requires Python)
pip install fonttools brotli

# Convert TTF to WOFF2
pyftsubset CharlotteVeronica-Script.ttf --output-file=CharlotteVeronica-Script.woff2 --flavor=woff2

# Convert TTF to WOFF
pyftsubset CharlotteVeronica-Script.ttf --output-file=CharlotteVeronica-Script.woff --flavor=woff
```

---

## Step 4: Add Fonts to Your Project

### Directory Structure:
```
Email-generator/
├── public/
│   ├── fonts/
│   │   ├── charlotte-veronica.css          ← Already exists
│   │   ├── CharlotteVeronica-Script.woff2  ← Add this
│   │   ├── CharlotteVeronica-Script.woff   ← Add this
│   │   └── CharlotteVeronica-Script.ttf    ← Add this
```

### Steps:
1. Navigate to your project folder: `d:\projects\Email-generator\public\fonts\`
2. Copy the three font files into this directory
3. Ensure filenames match exactly:
   - `CharlotteVeronica-Script.woff2`
   - `CharlotteVeronica-Script.woff`
   - `CharlotteVeronica-Script.ttf`

---

## Step 5: Verify Font Loading

### Option 1: Browser DevTools
1. Start your dev server: `npm run dev`
2. Open Preston template in the app
3. Open Browser DevTools (F12)
4. Go to Network tab → Filter by "Font"
5. Type in the signature field
6. Check if font files are loading (status 200)

### Option 2: Visual Check
1. Open the Preston template
2. Type a name in "Signature Name" field
3. Look at the preview
4. The text should appear in a **cursive/handwritten style**

**Current Behavior**:
- ❌ Without font files: Uses "Great Vibes" (Google Fonts fallback)
- ✅ With font files: Uses "Charlotte Veronica Script"

---

## Step 6: Testing

### Test Checklist:
- [ ] Font files copied to `/public/fonts/`
- [ ] Font loads in browser (check Network tab)
- [ ] Signature appears in handwritten style
- [ ] Desktop view looks correct
- [ ] Mobile view looks correct (36px font size)
- [ ] Export page shows correct font
- [ ] Downloaded HTML uses correct font
- [ ] Email clients render correctly

### Browser Testing:
Test in multiple browsers:
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

---

## Troubleshooting

### Issue: Font not loading

**Solution 1: Check file paths**
```css
/* In charlotte-veronica.css, verify paths: */
src: url('/fonts/CharlotteVeronica-Script.woff2') format('woff2'),
     url('/fonts/CharlotteVeronica-Script.woff') format('woff'),
     url('/fonts/CharlotteVeronica-Script.ttf') format('truetype');
```

**Solution 2: Check filenames**
- Filenames are case-sensitive
- Must match exactly: `CharlotteVeronica-Script` (not `charlotte-veronica-script`)

**Solution 3: Clear browser cache**
```
Chrome: Ctrl + Shift + Delete → Clear cached images and files
Firefox: Ctrl + Shift + Delete → Cached Web Content
```

### Issue: Font looks different than expected

**Solution: Adjust font size**
In `src/templates/templatePreston/index.tsx`:
```typescript
.signature-name-text {
  font-size: 48px;  // ← Change this value
  // Try: 40px, 44px, 52px, 56px
}
```

### Issue: Font doesn't appear in email clients

**Solution: Use fallback fonts**
The CSS already includes fallback fonts:
```css
font-family: 'Charlotte Veronica Script', 'Great Vibes', cursive, 'Brush Script MT', cursive;
```

Some email clients don't support custom fonts. The fallback will display instead.

---

## Advanced: Customizing the Signature

### Change Font Size:
Edit `src/templates/templatePreston/index.tsx`:
```typescript
.signature-name-text {
  font-size: 48px;        // Desktop
}

// Mobile
.signature-name-text {
  font-size: 36px !important;  // Mobile
}
```

### Change Color:
```typescript
.signature-name-text {
  color: #353a3d;  // Current: Dark gray
  // Try: #000000 (black), #1B365D (Preston blue)
}
```

### Change Letter Spacing:
```typescript
.signature-name-text {
  letter-spacing: 0;     // Current: None
  // Try: 1px, 2px, -1px
}
```

### Add Text Transform:
```typescript
.signature-name-text {
  text-transform: none;   // Current: As typed
  // Try: capitalize, uppercase, lowercase
}
```

---

## Font License Compliance

### If Using Commercial Font:
1. Keep proof of purchase
2. Check license terms for:
   - Number of users
   - Web embedding rights
   - Email signature usage
3. Ensure compliance with usage restrictions

### If Using Free Font:
1. Add attribution in your HTML footer:
   ```html
   <!-- Font by Grezline Studio -->
   ```
2. Only use for personal/non-commercial projects
3. Purchase commercial license before business use

---

## Current Fallback Font

While you add the Charlotte Veronica Script font files, the application uses **"Great Vibes"** from Google Fonts as a fallback.

**Great Vibes Characteristics**:
- Elegant script font
- Similar style to Charlotte Veronica
- Loads instantly (from Google CDN)
- Free to use
- Web-optimized

**You can keep using Great Vibes** if:
- You prefer it over Charlotte Veronica
- You want to avoid font licensing costs
- You want faster loading times

To permanently use Great Vibes:
1. No action needed - it's already the fallback
2. Or remove Charlotte Veronica from font stack in CSS

---

## Email Client Compatibility

### Desktop Email Clients:
- ✅ Outlook 2016+ (Windows)
- ✅ Apple Mail
- ⚠️ Outlook 2007-2013 (limited support)
- ✅ Thunderbird

### Webmail:
- ✅ Gmail (Chrome, Firefox, Safari)
- ✅ Outlook.com
- ⚠️ Yahoo Mail (may use fallback)
- ✅ Apple iCloud Mail

### Mobile:
- ✅ iOS Mail
- ✅ Gmail App
- ⚠️ Outlook Mobile (may use fallback)

**Note**: If a client doesn't support custom fonts, it will use the fallback font automatically.

---

## Support

If you encounter issues:
1. Check browser console for errors (F12 → Console tab)
2. Verify font files are in correct location
3. Clear browser cache
4. Check file permissions (fonts must be readable)
5. Test in different browsers

---

## Summary

✅ **Font structure is ready**
⏳ **You need to add font files**
✅ **Fallback font works meanwhile**
✅ **No code changes needed after adding fonts**

The signature will automatically use the Charlotte Veronica Script font once you add the files to `/public/fonts/`.
