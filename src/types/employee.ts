// Legacy interface for existing Stitch templates (TemplateOne, TemplateTwo)
export interface EmployeeDetails {
  name: string;
  role: string;
  email: string;
  phone: string;
  ext?: string;
  mobile?: string;
  location?: string;
  companyName?: string;
  avatarUrl?: string;
  socials?: {
    website?: string;
    linkedin?: string;
  };
}

// New unified interface for production templates (Preston & Co, Fox Alliance)
export interface EmployeeData {
  // Personal Information
  name: string;
  title: string;
  signatureName?: string; // Preston & Co: handwritten signature text (replaces nameImage)
  
  // Contact Information
  officePhone: string;
  officePhoneExt?: string;
  email: string;
  website: string;
  
  // Images (Template-specific)
  headshot?: string; // Fox Alliance circular profile
  signatureImage?: string; // Preston & Co: Auto-generated signature image (Cloudinary URL)
  nameImage?: string; // Preston & Co name graphic (deprecated - use signatureName instead)
  logoImage?: string; // Company logo (both templates use different logos)
  badge?: string; // Fox Alliance Forbes badge
  badgeOverlay?: string; // Fox Alliance Inc 5000 badge overlay
  
  // Icons (Preston & Co uses custom icons)
  phoneIcon?: string;
  emailIcon?: string;
  websiteIcon?: string;
  
  // Social Media (Dynamic - Fox Alliance)
  socialLinks?: Array<{
    platform: string; // e.g., "Instagram", "LinkedIn"
    iconUrl: string; // Cloudinary URL
    profileUrl: string; // Link to profile
  }>;
  
  // Branding/Custom Text
  tagline?: string; // Preston & Co: "FROM COUNTRY TO THE COAST."
  footerText?: string; // Preston & Co: "Proudly servicing..."
  socialHandle?: string; // Preston & Co: "@prestonandco_propertybuyers"
  copyright?: string; // Preston & Co: "Copyright ©PRESTON & CO"
}
