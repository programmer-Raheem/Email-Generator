# Environment Configuration Guide

## Overview

This document explains the environment variables used in the Essence Signature Generator and how to configure them properly.

---

## Environment Files

The project uses the following environment files:

| File | Purpose | Committed to Git |
|------|---------|------------------|
| `.env` | Development environment variables | ❌ No (ignored) |
| `.env.local` | Local development overrides | ❌ No (ignored) |
| `.env.example` | Example configuration template | ✅ Yes (safe to commit) |
| `.env.production` | Production environment variables | ❌ No (ignored) |

---

## Required Environment Variables

### Cloudinary Configuration

The application requires Cloudinary credentials for image upload and hosting.

```env
# Your Cloudinary cloud name (found in dashboard)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name

# Upload preset name (must be unsigned)
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your_preset_name
```

#### How to Get Cloudinary Credentials

1. **Sign Up**: Go to [cloudinary.com](https://cloudinary.com) and create a free account

2. **Get Cloud Name**:
   - Login to your dashboard
   - Find your **Cloud Name** at the top
   - Copy it to the environment variable

3. **Create Upload Preset**:
   - Go to **Settings** → **Upload**
   - Scroll to **Upload Presets**
   - Click **Add upload preset**
   - Set **Signing Mode** to **Unsigned**
   - Set **Folder** to `email-signatures` (optional but recommended)
   - Copy the **Preset Name**

---

## Current Configuration

### Development Environment

**File**: `.env`

```env
# Cloudinary Configuration
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=df80crgrw
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=email-signatures

# Application Configuration
NODE_ENV=development
```

### What Each Variable Does

#### `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`
- **Purpose**: Identifies your Cloudinary account
- **Format**: Alphanumeric string
- **Example**: `df80crgrw`
- **Required**: ✅ Yes
- **Public**: ✅ Yes (safe to expose in browser)

#### `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`
- **Purpose**: Defines upload settings and permissions
- **Format**: String (usually kebab-case)
- **Example**: `email-signatures`
- **Required**: ✅ Yes
- **Public**: ✅ Yes (unsigned preset is safe)

#### `NODE_ENV`
- **Purpose**: Defines the runtime environment
- **Format**: `development` | `production` | `test`
- **Default**: `development`
- **Required**: ❌ No (automatically set by Next.js)

---

## Environment Variable Naming Convention

### Next.js Public Variables

Variables prefixed with `NEXT_PUBLIC_` are **exposed to the browser**.

**✅ Safe for NEXT_PUBLIC_ prefix:**
- Cloudinary cloud name
- Upload preset names (unsigned only)
- API endpoints (public)
- Feature flags
- Analytics IDs

**❌ Never use NEXT_PUBLIC_ for:**
- API keys
- Secret tokens
- Database credentials
- Private encryption keys

---

## Validation

The application validates environment variables at runtime:

### Cloudinary Service Validation

```typescript
const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

if (!cloudName || !uploadPreset) {
  throw new Error('Cloudinary configuration missing');
}
```

**Error Message**: "Cloudinary configuration missing"

**Solution**: Ensure both variables are set in your `.env` file

---

## Setup Instructions

### First Time Setup

1. **Copy the example file**:
   ```bash
   cp .env.example .env
   ```

2. **Edit `.env` file**:
   ```bash
   # On Windows
   notepad .env
   
   # On Mac/Linux
   nano .env
   ```

3. **Add your credentials**:
   Replace the placeholder values with your actual Cloudinary credentials

4. **Restart the development server**:
   ```bash
   npm run dev
   ```

### Verifying Configuration

1. **Start the application**:
   ```bash
   npm run dev
   ```

2. **Navigate to workspace page**

3. **Try uploading an image**:
   - If successful: Configuration is correct ✅
   - If error: Check console for error message ❌

---

## Security Best Practices

### ✅ DO

- Keep `.env` files out of version control
- Use different credentials for development and production
- Rotate credentials periodically
- Use unsigned upload presets for browser uploads
- Restrict upload presets to specific folders
- Set file size limits in Cloudinary dashboard

### ❌ DON'T

- Commit `.env` files to Git
- Share credentials in public channels
- Use the same credentials across multiple projects
- Expose signed upload presets in browser code
- Use admin API keys in browser-accessible code

---

## Production Deployment

### Vercel

1. Go to project settings
2. Navigate to **Environment Variables**
3. Add each variable:
   - Key: `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`
   - Value: Your cloud name
4. Deploy

### Netlify

1. Go to **Site settings** → **Build & deploy** → **Environment**
2. Add variables:
   ```
   NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME = df80crgrw
   NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET = email-signatures
   ```
3. Deploy

### Docker

Create a `.env.production` file:

```env
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=df80crgrw
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=email-signatures
NODE_ENV=production
```

Build with environment variables:

```bash
docker build --build-arg NODE_ENV=production -t essence-signature .
docker run -p 3000:3000 --env-file .env.production essence-signature
```

---

## Troubleshooting

### Error: "Cloudinary configuration missing"

**Cause**: Environment variables are not loaded

**Solutions**:
1. Verify `.env` file exists in project root
2. Check variable names are spelled correctly
3. Restart the development server
4. Clear Next.js cache: `rm -rf .next`

### Error: "Upload failed"

**Cause**: Invalid Cloudinary credentials or permissions

**Solutions**:
1. Verify cloud name is correct
2. Verify upload preset exists in Cloudinary dashboard
3. Ensure upload preset is set to **Unsigned**
4. Check Cloudinary account is active
5. Verify file size is under preset limits

### Variables Not Loading

**Cause**: Environment file not in correct location or wrong format

**Solutions**:
1. Ensure `.env` is in project root (not in subdirectory)
2. Check file encoding is UTF-8
3. Ensure no spaces around `=` sign
4. Restart development server
5. Check for typos in variable names

---

## Additional Resources

- [Cloudinary Documentation](https://cloudinary.com/documentation)
- [Next.js Environment Variables](https://nextjs.org/docs/app/building-your-application/configuring/environment-variables)
- [Upload Presets Guide](https://cloudinary.com/documentation/upload_presets)

---

## Current Status

✅ `.env` file created  
✅ Cloudinary credentials configured  
✅ `.env.example` provided for reference  
✅ `.gitignore` properly configured  
✅ Variables validated in code  
✅ Ready for development  

---

## Support

If you encounter issues with environment configuration:

1. Check this document first
2. Verify credentials in Cloudinary dashboard
3. Check browser console for specific error messages
4. Review Next.js documentation
5. Contact support team

---

**Last Updated**: January 2026  
**Configuration Version**: 1.0.0
