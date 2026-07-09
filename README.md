# Essence Signature Generator

<div align="center">
  <img src="public/essence-logo.png" alt="Essence Logo" width="120" height="120">
  
  <h3>Professional Email Signature Generator</h3>
  <p>Enterprise-grade email signature creation with automatic image generation and seamless Cloudinary integration</p>

  ![Next.js](https://img.shields.io/badge/Next.js-16.2.10-black?style=flat-square&logo=next.js)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
  ![React](https://img.shields.io/badge/React-19.0-61DAFB?style=flat-square&logo=react)
  ![TailwindCSS](https://img.shields.io/badge/Tailwind-3.0-38B2AC?style=flat-square&logo=tailwind-css)
  ![License](https://img.shields.io/badge/License-Proprietary-red?style=flat-square)
</div>

---

## 🌟 Overview

**Essence Signature Generator** is a cutting-edge web application designed to streamline the creation of professional email signatures for teams and organizations. Built with modern web technologies and optimized for performance, it eliminates manual design work by automatically generating pixel-perfect signatures that work across all major email clients.

### Key Highlights

- 🎨 **Automatic Signature Generation**: Type your name and watch as beautiful handwritten signatures are generated automatically using custom fonts
- ☁️ **Cloudinary Integration**: All images are automatically uploaded and hosted on Cloudinary's global CDN
- 📧 **Email Client Compatible**: Guaranteed to work perfectly in Gmail, Outlook, Apple Mail, Yahoo Mail, and more
- 🎯 **Production Templates**: Professionally designed templates (Preston & Co, Fox Alliance) ready for immediate use
- 🔄 **Real-time Preview**: See your changes instantly with live preview functionality
- 💾 **State Persistence**: All data is saved automatically—navigate freely without losing progress
- 📱 **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices

---

## 🚀 Features

### Core Functionality

#### 1. **Automatic Signature Image Generation**
- Generates high-resolution PNG images from text using Charlotte Veronica Script font
- HTML5 Canvas rendering with anti-aliasing for professional quality
- Automatic font size calculation for optimal appearance
- 800ms debounce to prevent unnecessary API calls
- Transparent backgrounds for seamless integration

#### 2. **Cloudinary Asset Management**
- Automatic upload of all signature images to Cloudinary
- Secure URL generation for permanent hosting
- CDN delivery for fast global access
- Independent upload states for each image field
- Replace functionality for easy updates

#### 3. **Production Email Templates**

**Preston & Co Template**
- Handwritten signature with custom font
- Professional contact information layout
- Custom icons (phone, email, website)
- Tagline and footer customization
- Copyright text field
- Instagram handle integration
- Responsive design for mobile compatibility

**Fox Alliance Template**
- Circular profile headshot with badge overlay
- Forbes/Inc 5000 badge integration
- Dynamic social media links
- Company logo display
- Contact information with extension support
- Vertical divider design element

**Legacy Templates (Stitch)**
- Modern Minimalist (Template One)
- Classic Corporate (Template Two)
- Basic signature layouts for testing

#### 4. **State Management & Persistence**
- LocalStorage integration for data persistence
- Automatic save on every change
- State restoration on page load
- Navigation without data loss
- Separate state management for production and legacy templates

#### 5. **Export Capabilities**
- **Copy Signature**: Copy formatted HTML to clipboard for direct paste
- **Copy HTML**: Copy complete HTML document with all styles and meta tags
- **Download HTML**: Download standalone `.html` file ready for import
- Outlook conditional comments preserved
- Mobile-responsive CSS included
- Email client optimization applied

#### 6. **Live Preview System**
- Real-time updates as you type
- Desktop and mobile preview modes
- 3D tilt effect on hover
- Exact 1:1 scale representation
- Font rendering with fallbacks
- Image loading states

---

## 🛠️ Technology Stack

### Frontend Framework
- **Next.js 16.2.10** - React framework with App Router
- **React 19.0** - UI component library
- **TypeScript 5.0** - Type-safe development
- **Turbopack** - Next-generation bundler

### Styling & Design
- **Tailwind CSS 3.0** - Utility-first CSS framework
- **Material Design 3** - Google's design system implementation
- **Material Symbols** - Icon library
- **Custom Fonts** - Charlotte Veronica Script, Great Vibes, Google Fonts

### Image Processing & Storage
- **HTML5 Canvas API** - Client-side image generation
- **Cloudinary** - Cloud-based image management and CDN
- **Next.js Image** - Optimized image component

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **npm** - Package management

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0.0 or higher)
- **npm** (v9.0.0 or higher)
- **Git** (for version control)

You will also need:
- **Cloudinary Account** - For image hosting ([Sign up for free](https://cloudinary.com))
- **Modern Web Browser** - Chrome, Firefox, Safari, or Edge

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Email-generator
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
# Cloudinary Configuration
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
```

**How to get Cloudinary credentials:**

1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Go to Dashboard → Settings
3. Copy your **Cloud Name**
4. Go to Settings → Upload → Upload Presets
5. Create an unsigned upload preset
6. Copy the **Preset Name**

### 4. Add Font Files (Optional)

For the Charlotte Veronica Script font to display in the browser preview:

1. Obtain the Charlotte Veronica Script font files:
   - `CharlotteVeronica-Script.woff2`
   - `CharlotteVeronica-Script.woff`
   - `CharlotteVeronica-Script.ttf`

2. Place them in: `public/fonts/`

**Note**: The application will work without these files using Google Fonts fallback (Great Vibes). The exported email signatures use automatically generated images, so font files are not required for email compatibility.

---

## 🚀 Running the Application

### Development Mode

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

### Type Checking

```bash
npm run lint
```

---

## 📖 Usage Guide

### Creating Your First Signature

#### Step 1: Select a Template
1. Navigate to the home page
2. Browse the available templates
3. Click on your preferred template (Preston & Co or Fox Alliance recommended)
4. Click "Continue" to proceed

#### Step 2: Enter Employee Details

**For Preston & Co Template:**
1. Enter full name (e.g., "Josh Preston")
2. Enter job title (e.g., "DIRECTOR & BUYERS AGENT")
3. **Enter signature name** - The app will automatically generate a handwritten signature image
4. Enter office phone number
5. Enter email address
6. Enter website URL
7. Customize tagline, footer text, and social handle
8. Upload icons and logo via Cloudinary

**For Fox Alliance Template:**
1. Enter full name
2. Enter job title (max 4 words)
3. Enter phone number with extension
4. Enter email and website
5. Upload profile headshot
6. Upload badges and logo
7. Add social media links with icons

#### Step 3: Preview Your Signature
- View live preview on the right side
- Toggle between desktop and mobile views
- See changes update in real-time
- Signature image generates automatically (wait ~2-3 seconds)

#### Step 4: Export Your Signature

Navigate to the Export page and choose:

1. **Copy Signature** - Paste directly into email client settings
2. **Copy HTML** - Get complete HTML document for manual integration
3. **Download HTML** - Download `.html` file for importing

---

## 🎨 Customization

### Adding New Templates

1. Create a new template component in `src/templates/`
2. Follow the existing structure (Preston or Fox templates)
3. Add template metadata to the template selector
4. Update the `TemplateType` in workspace page

### Modifying Existing Templates

Templates are located in `src/templates/`:
- `templatePreston/index.tsx` - Preston & Co
- `templateFox/index.tsx` - Fox Alliance
- `templateOne/index.tsx` - Modern Minimalist
- `templateTwo/index.tsx` - Classic Corporate

**Important**: When modifying templates, maintain the dual rendering structure:
- Preview mode: Uses custom fonts (for browser display)
- Export mode: Uses images (for email compatibility)

### Styling Customization

Global styles are defined in:
- `src/app/globals.css` - Global CSS and Tailwind configuration
- `tailwind.config.ts` - Tailwind theme customization

---

## 🏗️ Project Structure

```
Email-generator/
├── public/                      # Static assets
│   ├── fonts/                   # Custom font files
│   ├── essence-logo.png         # Application logo
│   └── ...                      # Template images
├── src/
│   ├── app/                     # Next.js App Router pages
│   │   ├── page.tsx            # Home page (template selection)
│   │   ├── workspace/          # Signature editor
│   │   ├── export/             # Export preview page
│   │   └── layout.tsx          # Root layout
│   ├── components/             # React components
│   │   ├── layout/             # Header, Sidebar
│   │   ├── sections/           # Template selector
│   │   └── ui/                 # Reusable UI components
│   ├── hooks/                  # Custom React hooks
│   │   ├── useCloudinary.ts    # Cloudinary upload hook
│   │   ├── useToast.ts         # Toast notifications
│   │   └── useAutoSignatureGeneration.ts  # Auto signature generation
│   ├── services/               # External service integrations
│   │   └── cloudinary.ts       # Cloudinary API service
│   ├── templates/              # Email signature templates
│   │   ├── templatePreston/    # Preston & Co
│   │   ├── templateFox/        # Fox Alliance
│   │   ├── templateOne/        # Modern Minimalist
│   │   └── templateTwo/        # Classic Corporate
│   ├── types/                  # TypeScript type definitions
│   │   └── employee.ts         # Employee data interfaces
│   └── utils/                  # Utility functions
│       ├── generateSignatureImage.ts  # Canvas image generation
│       ├── copyHtml.ts         # HTML copy utilities
│       ├── downloadHtml.ts     # HTML download utilities
│       └── templateImages.ts   # Image path exports
├── .env.local                  # Environment variables (create this)
├── package.json                # Project dependencies
├── tsconfig.json              # TypeScript configuration
├── tailwind.config.ts         # Tailwind CSS configuration
└── next.config.ts             # Next.js configuration
```

---

## 🧪 Testing

### Manual Testing Checklist

**Template Selection:**
- [ ] All four templates display correctly
- [ ] Selection indicator works
- [ ] Continue button navigates to workspace

**Signature Generation (Preston Template):**
- [ ] Type signature name
- [ ] Wait 1 second after typing stops
- [ ] Observe "🎨 Generating..." message
- [ ] Signature image generates successfully
- [ ] Toast notification appears
- [ ] Preview updates with generated image

**Form Input:**
- [ ] All fields accept input
- [ ] Phone formatting works
- [ ] Email validation works
- [ ] Character limits respected (job title: 4 words)

**Image Uploads:**
- [ ] Cloudinary upload works for all fields
- [ ] Progress indicator shows during upload
- [ ] Replace button works correctly
- [ ] Images persist after navigation

**State Persistence:**
- [ ] Fill all fields
- [ ] Navigate to Export page
- [ ] Navigate back to Workspace
- [ ] All data still present

**Preview:**
- [ ] Desktop view displays correctly
- [ ] Mobile view displays correctly
- [ ] Live updates work in real-time
- [ ] Fonts render correctly

**Export:**
- [ ] Copy Signature works
- [ ] Copy HTML works
- [ ] Download HTML works
- [ ] Downloaded file opens in browser
- [ ] Signature displays correctly in email clients

### Email Client Testing

Test exported signatures in:
- ✅ Gmail (Web)
- ✅ Gmail (Mobile App)
- ✅ Outlook (Windows Desktop)
- ✅ Outlook (Mac)
- ✅ Outlook (Web)
- ✅ Apple Mail
- ✅ Yahoo Mail
- ✅ Thunderbird

---

## 🐛 Troubleshooting

### Common Issues

#### Signature Image Not Generating

**Problem**: Signature image doesn't generate after typing name

**Solutions**:
1. Check browser console for errors
2. Verify Cloudinary credentials in `.env.local`
3. Ensure you're using Preston template (auto-generation only works for Preston)
4. Wait at least 1 second after typing stops
5. Check network tab for failed Cloudinary uploads

#### Cloudinary Upload Fails

**Problem**: Images fail to upload to Cloudinary

**Solutions**:
1. Verify `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` is correct
2. Verify `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` is correct
3. Ensure upload preset is set to "unsigned"
4. Check Cloudinary dashboard for upload restrictions
5. Verify file size is under 5MB
6. Check internet connection

#### Fonts Not Displaying

**Problem**: Charlotte Veronica Script font doesn't display

**Solutions**:
1. Add font files to `public/fonts/` directory
2. Check font file names match exactly
3. Clear browser cache
4. Use fallback font (Great Vibes) - already configured
5. For email export, fonts are converted to images automatically

#### State Not Persisting

**Problem**: Data is lost when navigating between pages

**Solutions**:
1. Check browser localStorage is enabled
2. Clear localStorage and try again: `localStorage.clear()`
3. Check browser console for errors
4. Ensure you're on the same domain (not switching between localhost and IP)

#### Preview Not Updating

**Problem**: Changes don't reflect in preview

**Solutions**:
1. Check React DevTools for state updates
2. Verify the correct template is selected
3. Hard refresh the page (Ctrl+Shift+R)
4. Check for JavaScript errors in console

---

## 📊 Performance Optimization

### Image Generation
- Debounced to 800ms to prevent excessive API calls
- Request cancellation on component unmount
- High-quality PNG generation with minimal file size
- 2x resolution for retina displays

### Cloudinary Integration
- CDN delivery for global performance
- Automatic image optimization
- Lazy loading for preview images
- Progress tracking for better UX

### Code Splitting
- Next.js automatic code splitting
- Dynamic imports for templates
- Route-based code splitting
- Turbopack for faster builds

---

## 🔐 Security Considerations

- All Cloudinary uploads use unsigned presets
- Environment variables kept secure (never committed)
- XSS protection via React's built-in escaping
- HTTPS required for production deployment
- Input validation on all form fields
- File type and size validation for uploads

---

## 🚢 Deployment

### Recommended Platforms

**Vercel (Recommended)**
```bash
npm install -g vercel
vercel
```

**Netlify**
```bash
npm run build
# Deploy the .next folder
```

**Docker**
```bash
docker build -t essence-signature .
docker run -p 3000:3000 essence-signature
```

### Environment Variables in Production

Ensure the following environment variables are set in your hosting platform:
- `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`
- `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`

---

## 📝 License

This project is proprietary software owned by Essence. All rights reserved.

Unauthorized copying, distribution, modification, or use of this software is strictly prohibited without explicit written permission from Essence.

© 2026 Essence. All Rights Reserved.

---

## 👥 Credits

### Development Team
- **Senior Frontend Engineer** - Full-stack implementation
- **UI/UX Designer** - Interface design and user experience
- **Email Specialist** - HTML email compatibility testing

### Technologies Used
- Next.js by Vercel
- React by Meta
- Tailwind CSS by Tailwind Labs
- Cloudinary by Cloudinary Ltd
- Material Design by Google

### Fonts
- Charlotte Veronica Script (licensed)
- Great Vibes by Google Fonts
- Inter by Rasmus Andersson
- Montserrat by Julieta Ulanovsky

---

## 📞 Support

For technical support, feature requests, or bug reports, please contact:

**Email**: support@essence.com  
**Documentation**: [Project Documentation](./docs/)

---

## 🗺️ Roadmap

### Version 2.0 (Q2 2026)
- [ ] Bulk signature generation for teams
- [ ] Active Directory integration
- [ ] Custom template builder (drag-and-drop)
- [ ] Advanced analytics dashboard
- [ ] Multi-language support

### Version 2.1 (Q3 2026)
- [ ] API endpoints for programmatic access
- [ ] Webhooks for signature generation
- [ ] SSO authentication (SAML, OAuth)
- [ ] Role-based access control
- [ ] Audit logs

### Version 3.0 (Q4 2026)
- [ ] AI-powered signature optimization
- [ ] A/B testing for signature variations
- [ ] Integration with email marketing platforms
- [ ] Mobile app (iOS and Android)
- [ ] White-label solution for agencies

---

## 🎯 Version History

### v1.0.0 (January 2026) - Initial Release
- ✅ Four professional email templates
- ✅ Automatic signature image generation
- ✅ Cloudinary integration
- ✅ Real-time preview
- ✅ State persistence
- ✅ Email client compatibility
- ✅ Responsive design
- ✅ Export functionality (Copy/Download)

---

<div align="center">
  <p>Built with ❤️ by Essence</p>
  <p>© 2026 Essence. All Rights Reserved.</p>
</div>
