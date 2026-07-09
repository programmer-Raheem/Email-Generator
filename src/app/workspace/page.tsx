"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Input } from "@/components/ui/Input";
import { Upload } from "@/components/ui/Upload";
import { Button } from "@/components/ui/Button";
import { Toast } from "@/components/ui/Toast";
import { TemplateOne } from "@/templates/templateOne";
import { TemplateTwo } from "@/templates/templateTwo";
import { TemplatePreston } from "@/templates/templatePreston";
import { TemplateFox } from "@/templates/templateFox";
import { EmployeeDetails, EmployeeData } from "@/types/employee";
import { useCloudinary } from "@/hooks/useCloudinary";
import { useToast } from "@/hooks/useToast";
import { useAutoSignatureGeneration } from "@/hooks/useAutoSignatureGeneration";
import { brandLogo } from "@/utils/templateImages";

type TemplateType = "template-1" | "template-2" | "template-preston" | "template-fox";

export default function WorkspacePage() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType>("template-preston");
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Toast notifications
  const { toast, hideToast, success, error: showError } = useToast();

  // Cloudinary hooks for each image upload field
  const prestonLogo = useCloudinary();
  const prestonSignatureImage = useCloudinary(); // For email-compatible signature image
  const prestonPhoneIcon = useCloudinary();
  const prestonEmailIcon = useCloudinary();
  const prestonWebsiteIcon = useCloudinary();

  const foxHeadshot = useCloudinary();
  const foxBadgeOverlay = useCloudinary();
  const foxBadge = useCloudinary();
  const foxLogo = useCloudinary();
  
  // Dynamic social icon uploads for Fox template
  const [foxSocialIconUploads, setFoxSocialIconUploads] = useState<{
    [key: number]: {
      uploading: boolean;
      progress: number;
      error: string | null;
      imageUrl: string | null;
    };
  }>({});

  const stitchAvatar = useCloudinary();

  // State for Stitch templates (TemplateOne, TemplateTwo)
  const [stitchEmployee, setStitchEmployee] = useState<EmployeeDetails>({
    name: "Jonathan Doe",
    role: "Senior Creative Director",
    email: "jonathan.doe@essence.com",
    phone: "+1 (555) 123-4567",
    ext: "ext. 402",
    mobile: "+1 (555) 987-6543",
    companyName: "www.essence.com",
  });

  // State for Production templates (Preston & Fox)
  const [productionEmployee, setProductionEmployee] = useState<EmployeeData>({
    name: "",
    title: "",
    officePhone: "",
    officePhoneExt: "",
    email: "",
    website: "",
    socialLinks: [],
  });

  // Update productionEmployee images whenever Cloudinary uploads complete
  useEffect(() => {
    setProductionEmployee((prev) => ({
      ...prev,
      // Preston images
      logoImage: prestonLogo.uploadState.imageUrl || prev.logoImage,
      signatureImage: prestonSignatureImage.uploadState.imageUrl || prev.signatureImage,
      phoneIcon: prestonPhoneIcon.uploadState.imageUrl || prev.phoneIcon,
      emailIcon: prestonEmailIcon.uploadState.imageUrl || prev.emailIcon,
      websiteIcon: prestonWebsiteIcon.uploadState.imageUrl || prev.websiteIcon,
      // Fox images
      headshot: foxHeadshot.uploadState.imageUrl || prev.headshot,
      badgeOverlay: foxBadgeOverlay.uploadState.imageUrl || prev.badgeOverlay,
      badge: foxBadge.uploadState.imageUrl || prev.badge,
    }));
  }, [
    prestonLogo.uploadState.imageUrl,
    prestonSignatureImage.uploadState.imageUrl,
    prestonPhoneIcon.uploadState.imageUrl,
    prestonEmailIcon.uploadState.imageUrl,
    prestonWebsiteIcon.uploadState.imageUrl,
    foxHeadshot.uploadState.imageUrl,
    foxBadgeOverlay.uploadState.imageUrl,
    foxBadge.uploadState.imageUrl,
  ]);

  // Update Fox logo separately (it's used differently)
  useEffect(() => {
    if (foxLogo.uploadState.imageUrl) {
      setProductionEmployee((prev) => ({
        ...prev,
        logoImage: foxLogo.uploadState.imageUrl || prev.logoImage,
      }));
    }
  }, [foxLogo.uploadState.imageUrl]);

  // Auto-generate signature image when signature name changes (Preston template only)
  const autoSignatureGeneration = useAutoSignatureGeneration({
    signatureName: productionEmployee.signatureName || "",
    enabled: selectedTemplate === "template-preston",
    debounceMs: 800,
    onSuccess: (cloudinaryUrl) => {
      setProductionEmployee((prev) => ({
        ...prev,
        signatureImage: cloudinaryUrl,
      }));
      success("Signature image generated successfully!");
    },
    onError: (errorMessage) => {
      showError(`Signature generation failed: ${errorMessage}`);
    },
  });

  // Update Stitch avatar
  useEffect(() => {
    if (stitchAvatar.uploadState.imageUrl) {
      setStitchEmployee((prev) => ({
        ...prev,
        avatarUrl: stitchAvatar.uploadState.imageUrl || prev.avatarUrl,
      }));
    }
  }, [stitchAvatar.uploadState.imageUrl]);

  // Load selected template from localStorage on mount
  useEffect(() => {
    const savedTemplate = localStorage.getItem("selectedTemplate") as TemplateType;
    if (savedTemplate) {
      setSelectedTemplate(savedTemplate);
    }

    // Load saved employee data from localStorage
    const savedProductionEmployee = localStorage.getItem("productionEmployee");
    if (savedProductionEmployee) {
      try {
        setProductionEmployee(JSON.parse(savedProductionEmployee));
      } catch (e) {
        console.error("Failed to parse saved production employee data", e);
      }
    }

    const savedStitchEmployee = localStorage.getItem("stitchEmployee");
    if (savedStitchEmployee) {
      try {
        setStitchEmployee(JSON.parse(savedStitchEmployee));
      } catch (e) {
        console.error("Failed to parse saved stitch employee data", e);
      }
    }

    setIsLoading(false);
  }, []);

  // Save employee data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("productionEmployee", JSON.stringify(productionEmployee));
  }, [productionEmployee]);

  useEffect(() => {
    localStorage.setItem("stitchEmployee", JSON.stringify(stitchEmployee));
  }, [stitchEmployee]);

  // Upload handlers
  const handleUpload = async (file: File, cloudinaryHook: ReturnType<typeof useCloudinary>) => {
    const url = await cloudinaryHook.uploadImage(file);
    if (url) {
      success("Image uploaded successfully");
    } else if (cloudinaryHook.uploadState.error) {
      showError(cloudinaryHook.uploadState.error);
    }
  };

  const handleSocialIconUpload = async (file: File, socialIndex: number) => {
    // Set uploading state
    setFoxSocialIconUploads(prev => ({
      ...prev,
      [socialIndex]: { uploading: true, progress: 30, error: null, imageUrl: null }
    }));

    try {
      // Use the cloudinary service directly for social icons
      const { cloudinaryService } = await import("@/services/cloudinary");
      const validation = cloudinaryService.validateFile(file);
      
      if (!validation.valid) {
        throw new Error(validation.error);
      }

      const result = await cloudinaryService.uploadImage(file);
      
      // Update state with success
      setFoxSocialIconUploads(prev => ({
        ...prev,
        [socialIndex]: { uploading: false, progress: 100, error: null, imageUrl: result.secure_url }
      }));

      // Update the social link with the uploaded icon URL
      const newSocials = [...(productionEmployee.socialLinks || [])];
      newSocials[socialIndex].iconUrl = result.secure_url;
      setProductionEmployee({ ...productionEmployee, socialLinks: newSocials });

      success("Social icon uploaded successfully");
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Upload failed";
      setFoxSocialIconUploads(prev => ({
        ...prev,
        [socialIndex]: { uploading: false, progress: 0, error: errorMessage, imageUrl: null }
      }));
      showError(errorMessage);
    }
  };

  const resetSocialIconUpload = (socialIndex: number) => {
    setFoxSocialIconUploads(prev => {
      const newState = { ...prev };
      delete newState[socialIndex];
      return newState;
    });

    // Clear the iconUrl from the social link
    const newSocials = [...(productionEmployee.socialLinks || [])];
    newSocials[socialIndex].iconUrl = "";
    setProductionEmployee({ ...productionEmployee, socialLinks: newSocials });
  };

  // Render the correct template based on selection
  const renderPreview = () => {
    const scale = previewMode === "mobile" ? 0.6 : 1;
    
    switch (selectedTemplate) {
      case "template-1":
        return <TemplateOne details={stitchEmployee} mode="signature" />;
      case "template-2":
        return <TemplateTwo details={stitchEmployee} mode="signature" />;
      case "template-preston":
        return <TemplatePreston data={productionEmployee} mode="signature" />;
      case "template-fox":
        return <TemplateFox data={productionEmployee} mode="signature" />;
      default:
        return <TemplateOne details={stitchEmployee} mode="signature" />;
    }
  };

  // Render form fields based on selected template
  const renderForm = () => {
    // Stitch templates (template-1, template-2)
    if (selectedTemplate === "template-1" || selectedTemplate === "template-2") {
      return (
        <form className="space-y-6 text-left" onSubmit={(e) => e.preventDefault()}>
          <Input
            label="Full Name"
            id="full_name"
            placeholder="Jonathan Doe"
            value={stitchEmployee.name}
            onChange={(e) => setStitchEmployee({ ...stitchEmployee, name: e.target.value })}
          />

          <Input
            label="Job Title"
            id="job_title"
            placeholder="Senior Creative Director"
            value={stitchEmployee.role}
            onChange={(e) => setStitchEmployee({ ...stitchEmployee, role: e.target.value })}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Office Phone"
              id="office_phone"
              placeholder="+1 (555) 000-0000"
              value={stitchEmployee.phone}
              onChange={(e) => setStitchEmployee({ ...stitchEmployee, phone: e.target.value })}
            />
            <Input
              label="Extension"
              id="extension"
              placeholder="ext. 123"
              value={stitchEmployee.ext}
              onChange={(e) => setStitchEmployee({ ...stitchEmployee, ext: e.target.value })}
            />
          </div>

          <Input
            label="Mobile Phone"
            id="mobile_phone"
            placeholder="+1 (555) 000-0000"
            value={stitchEmployee.mobile}
            onChange={(e) => setStitchEmployee({ ...stitchEmployee, mobile: e.target.value })}
          />

          <Input
            label="Email Address"
            id="email_address"
            type="email"
            placeholder="jonathan.d@essence.com"
            value={stitchEmployee.email}
            onChange={(e) => setStitchEmployee({ ...stitchEmployee, email: e.target.value })}
          />

          <Input
            label="Website URL"
            id="website_url"
            placeholder="www.essence.com"
            value={stitchEmployee.companyName}
            onChange={(e) => setStitchEmployee({ ...stitchEmployee, companyName: e.target.value })}
          />
        </form>
      );
    }

    // Preston & Co template
    if (selectedTemplate === "template-preston") {
      return (
        <form className="space-y-6 text-left" onSubmit={(e) => e.preventDefault()}>
          <Input
            label="Full Name"
            id="full_name"
            placeholder="Josh Preston"
            value={productionEmployee.name}
            onChange={(e) => setProductionEmployee({ ...productionEmployee, name: e.target.value })}
          />

          <Input
            label="Job Title"
            id="job_title"
            placeholder="DIRECTOR & BUYERS AGENT"
            value={productionEmployee.title}
            onChange={(e) => {
              const words = e.target.value.split(' ').filter(w => w.length > 0);
              if (words.length <= 4) {
                setProductionEmployee({ ...productionEmployee, title: e.target.value });
              }
            }}
            helperText="Maximum 4 words"
          />

          <Input
            label="Signature Name"
            id="signature_name"
            placeholder="Josh Preston"
            value={productionEmployee.signatureName || ""}
            onChange={(e) => setProductionEmployee({ ...productionEmployee, signatureName: e.target.value })}
            helperText={
              autoSignatureGeneration.isGenerating
                ? "🎨 Generating signature image..."
                : autoSignatureGeneration.error
                ? `❌ ${autoSignatureGeneration.error}`
                : productionEmployee.signatureImage
                ? "✅ Signature image generated automatically"
                : "Type your signature name - image will be generated automatically"
            }
          />

          <Input
            label="Office Phone"
            id="office_phone"
            placeholder="0416 968 734"
            value={productionEmployee.officePhone}
            onChange={(e) => setProductionEmployee({ ...productionEmployee, officePhone: e.target.value })}
          />

          <Input
            label="Email Address"
            id="email_address"
            type="email"
            placeholder="josh@prestonandco.com.au"
            value={productionEmployee.email}
            onChange={(e) => setProductionEmployee({ ...productionEmployee, email: e.target.value })}
          />

          <Input
            label="Website URL"
            id="website_url"
            placeholder="prestonandco.com.au"
            value={productionEmployee.website}
            onChange={(e) => setProductionEmployee({ ...productionEmployee, website: e.target.value })}
          />

          <Input
            label="Tagline"
            id="tagline"
            placeholder="FROM COUNTRY TO THE COAST."
            value={productionEmployee.tagline || ""}
            onChange={(e) => setProductionEmployee({ ...productionEmployee, tagline: e.target.value })}
          />

          <Input
            label="Footer Text"
            id="footer_text"
            placeholder="Proudly servicing Sunshine Coast & Surrounds"
            value={productionEmployee.footerText || ""}
            onChange={(e) => setProductionEmployee({ ...productionEmployee, footerText: e.target.value })}
          />

          <Input
            label="Social Handle"
            id="social_handle"
            placeholder="@prestonandco_propertybuyers"
            value={productionEmployee.socialHandle || ""}
            onChange={(e) => setProductionEmployee({ ...productionEmployee, socialHandle: e.target.value })}
          />

          <Input
            label="Copyright Text"
            id="copyright_text"
            placeholder="Copyright ©PRESTON & CO"
            value={productionEmployee.copyright || ""}
            onChange={(e) => setProductionEmployee({ ...productionEmployee, copyright: e.target.value })}
          />

          <div className="space-y-4">
            <h3 className="font-headline-sm text-on-surface">Images</h3>
            <Upload 
              label="Logo Image (220x220)" 
              onFileSelect={(file) => handleUpload(file, prestonLogo)}
              uploading={prestonLogo.uploadState.uploading}
              progress={prestonLogo.uploadState.progress}
              imageUrl={prestonLogo.uploadState.imageUrl}
              onReplace={prestonLogo.resetUpload}
              error={prestonLogo.uploadState.error || undefined}
            />
            <Upload 
              label="Phone Icon (24x24)" 
              onFileSelect={(file) => handleUpload(file, prestonPhoneIcon)}
              uploading={prestonPhoneIcon.uploadState.uploading}
              progress={prestonPhoneIcon.uploadState.progress}
              imageUrl={prestonPhoneIcon.uploadState.imageUrl}
              onReplace={prestonPhoneIcon.resetUpload}
              error={prestonPhoneIcon.uploadState.error || undefined}
            />
            <Upload 
              label="Email Icon (24x24)" 
              onFileSelect={(file) => handleUpload(file, prestonEmailIcon)}
              uploading={prestonEmailIcon.uploadState.uploading}
              progress={prestonEmailIcon.uploadState.progress}
              imageUrl={prestonEmailIcon.uploadState.imageUrl}
              onReplace={prestonEmailIcon.resetUpload}
              error={prestonEmailIcon.uploadState.error || undefined}
            />
            <Upload 
              label="Website Icon (24x24)" 
              onFileSelect={(file) => handleUpload(file, prestonWebsiteIcon)}
              uploading={prestonWebsiteIcon.uploadState.uploading}
              progress={prestonWebsiteIcon.uploadState.progress}
              imageUrl={prestonWebsiteIcon.uploadState.imageUrl}
              onReplace={prestonWebsiteIcon.resetUpload}
              error={prestonWebsiteIcon.uploadState.error || undefined}
            />
          </div>
        </form>
      );
    }

    // Fox Alliance template
    if (selectedTemplate === "template-fox") {
      return (
        <form className="space-y-6 text-left" onSubmit={(e) => e.preventDefault()}>
          <Input
            label="Full Name"
            id="full_name"
            placeholder="Victoria Blankenship"
            value={productionEmployee.name}
            onChange={(e) => setProductionEmployee({ ...productionEmployee, name: e.target.value })}
          />

          <Input
            label="Job Title"
            id="job_title"
            placeholder="OPERATIONS ASSISTANT"
            value={productionEmployee.title}
            onChange={(e) => {
              const words = e.target.value.split(' ').filter(w => w.length > 0);
              if (words.length <= 4) {
                setProductionEmployee({ ...productionEmployee, title: e.target.value });
              }
            }}
            helperText="Maximum 4 words"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Office Phone"
              id="office_phone"
              placeholder="(512) 327-1000"
              value={productionEmployee.officePhone}
              onChange={(e) => setProductionEmployee({ ...productionEmployee, officePhone: e.target.value })}
            />
            <Input
              label="Extension"
              id="extension"
              placeholder="129"
              value={productionEmployee.officePhoneExt || ""}
              onChange={(e) => setProductionEmployee({ ...productionEmployee, officePhoneExt: e.target.value })}
            />
          </div>

          <Input
            label="Email Address"
            id="email_address"
            type="email"
            placeholder="victoria@thefoxalliance.com"
            value={productionEmployee.email}
            onChange={(e) => setProductionEmployee({ ...productionEmployee, email: e.target.value })}
          />

          <Input
            label="Website URL"
            id="website_url"
            placeholder="thefoxalliance.com"
            value={productionEmployee.website}
            onChange={(e) => setProductionEmployee({ ...productionEmployee, website: e.target.value })}
          />

          <div className="space-y-4">
            <h3 className="font-headline-sm text-on-surface">Images</h3>
            <Upload 
              label="Profile Headshot (130x130, circular)" 
              onFileSelect={(file) => handleUpload(file, foxHeadshot)}
              uploading={foxHeadshot.uploadState.uploading}
              progress={foxHeadshot.uploadState.progress}
              imageUrl={foxHeadshot.uploadState.imageUrl}
              onReplace={foxHeadshot.resetUpload}
              error={foxHeadshot.uploadState.error || undefined}
            />
            <Upload 
              label="Badge Overlay (Inc 5000 - 52x52)" 
              onFileSelect={(file) => handleUpload(file, foxBadgeOverlay)}
              uploading={foxBadgeOverlay.uploadState.uploading}
              progress={foxBadgeOverlay.uploadState.progress}
              imageUrl={foxBadgeOverlay.uploadState.imageUrl}
              onReplace={foxBadgeOverlay.resetUpload}
              error={foxBadgeOverlay.uploadState.error || undefined}
            />
            <Upload 
              label="Forbes Badge (100x100)" 
              onFileSelect={(file) => handleUpload(file, foxBadge)}
              uploading={foxBadge.uploadState.uploading}
              progress={foxBadge.uploadState.progress}
              imageUrl={foxBadge.uploadState.imageUrl}
              onReplace={foxBadge.resetUpload}
              error={foxBadge.uploadState.error || undefined}
            />
            <Upload 
              label="Company Logo (320px wide)" 
              onFileSelect={(file) => handleUpload(file, foxLogo)}
              uploading={foxLogo.uploadState.uploading}
              progress={foxLogo.uploadState.progress}
              imageUrl={foxLogo.uploadState.imageUrl}
              onReplace={foxLogo.resetUpload}
              error={foxLogo.uploadState.error || undefined}
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-on-surface">Social Media Links</h3>
              <Button
                variant="outline"
                className="text-xs"
                onClick={() => {
                  const newSocials = [
                    ...(productionEmployee.socialLinks || []),
                    { platform: "", iconUrl: "", profileUrl: "" },
                  ];
                  setProductionEmployee({ ...productionEmployee, socialLinks: newSocials });
                }}
              >
                <span className="material-symbols-outlined text-[16px]">add</span>
                Add Social Icon
              </Button>
            </div>

            {(productionEmployee.socialLinks || []).map((social, index) => (
              <div key={index} className="border border-outline-variant rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-label-md text-on-surface">Social Icon {index + 1}</span>
                  <button
                    type="button"
                    className="text-error"
                    onClick={() => {
                      const newSocials = productionEmployee.socialLinks?.filter((_, i) => i !== index) || [];
                      setProductionEmployee({ ...productionEmployee, socialLinks: newSocials });
                    }}
                  >
                    <span className="material-symbols-outlined text-[20px]">delete</span>
                  </button>
                </div>
                <Input
                  label="Platform Name"
                  placeholder="Instagram"
                  value={social.platform}
                  onChange={(e) => {
                    const newSocials = [...(productionEmployee.socialLinks || [])];
                    newSocials[index].platform = e.target.value;
                    setProductionEmployee({ ...productionEmployee, socialLinks: newSocials });
                  }}
                />
                <Upload 
                  label="Icon Image (24x24)" 
                  onFileSelect={(file) => handleSocialIconUpload(file, index)}
                  uploading={foxSocialIconUploads[index]?.uploading || false}
                  progress={foxSocialIconUploads[index]?.progress || 0}
                  imageUrl={social.iconUrl || foxSocialIconUploads[index]?.imageUrl || null}
                  onReplace={() => resetSocialIconUpload(index)}
                  error={foxSocialIconUploads[index]?.error || undefined}
                />
                <Input
                  label="Profile URL"
                  placeholder="https://instagram.com/username"
                  value={social.profileUrl}
                  onChange={(e) => {
                    const newSocials = [...(productionEmployee.socialLinks || [])];
                    newSocials[index].profileUrl = e.target.value;
                    setProductionEmployee({ ...productionEmployee, socialLinks: newSocials });
                  }}
                />
              </div>
            ))}
          </div>
        </form>
      );
    }

    return null;
  };

  return (
    <>
      {/* Header Layout */}
      <Header activeTab="details" />

      {/* Sidebar Layout */}
      <Sidebar
        activeItem="workspace"
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        isMobileOpen={isMobileSidebarOpen}
        onMobileClose={() => setIsMobileSidebarOpen(false)}
      />

      {/* Main Canvas Area */}
      <main
        className={`transition-all duration-300 pt-16 min-h-screen bg-surface ${
          isSidebarCollapsed ? "lg:pl-20" : "lg:pl-64"
        }`}
      >
        <div className="flex flex-col lg:flex-row min-h-[calc(100vh-64px)] overflow-hidden">
          {/* Left Form Section (40%) */}
          <section className="w-full lg:w-[40%] p-6 lg:p-10 bg-white border-r border-outline-variant overflow-y-auto">
            <div className="max-w-md mx-auto">
              <div className="mb-10 text-left">
                <h1 className="font-headline-md text-on-surface mb-2 text-2xl font-bold">
                  Employee Details
                </h1>
                <p className="text-on-surface-variant font-body-md">
                  Fill in the professional information to populate the signature template.
                </p>
              </div>

              {/* Avatar Headshot Upload - Only show for templates that need it */}
              {selectedTemplate !== "template-preston" && (
                <div className="mb-8">
                  <Upload 
                    label="Headshot Photo" 
                    onFileSelect={(file) => handleUpload(file, stitchAvatar)}
                    uploading={stitchAvatar.uploadState.uploading}
                    progress={stitchAvatar.uploadState.progress}
                    imageUrl={stitchAvatar.uploadState.imageUrl}
                    onReplace={stitchAvatar.resetUpload}
                    error={stitchAvatar.uploadState.error || undefined}
                  />
                </div>
              )}

              {/* Dynamic Form Fields */}
              {renderForm()}
            </div>
          </section>

          {/* Right Live Preview Section (60%) */}
          <section className="w-full lg:w-[60%] bg-[#f8fafc] flex items-start justify-center p-6 lg:p-12">
            <div className="w-full max-w-5xl">
              <div className="flex items-center justify-between mb-6">
                {/* Real-time Indicator Badge */}
                <div className="flex items-center gap-2 px-3 py-1 bg-surface-container-highest text-primary font-label-md rounded-full text-xs">
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  Real-time Preview
                </div>

                {/* Device Layout Switcher */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPreviewMode("desktop")}
                    className={`p-2 rounded-lg transition-colors ${
                      previewMode === "desktop"
                        ? "text-primary bg-surface-container-high font-bold"
                        : "text-on-surface-variant hover:bg-surface-container-high"
                    }`}
                    title="Desktop Preview"
                  >
                    <span className="material-symbols-outlined" data-icon="desktop_windows">
                      desktop_windows
                    </span>
                  </button>
                  <button
                    onClick={() => setPreviewMode("mobile")}
                    className={`p-2 rounded-lg transition-colors ${
                      previewMode === "mobile"
                        ? "text-primary bg-surface-container-high font-bold"
                        : "text-on-surface-variant hover:bg-surface-container-high"
                    }`}
                    title="Mobile Preview"
                  >
                    <span className="material-symbols-outlined" data-icon="smartphone">
                      smartphone
                    </span>
                  </button>
                </div>
              </div>

              {/* Canvas Container / Simulated Browser Frame */}
              <div className="bg-white border border-outline-variant rounded-2xl shadow-sm overflow-hidden h-[650px] w-full flex flex-col">
                <div className="h-10 bg-surface-container-low border-b border-outline-variant flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                </div>

                {/* Outer Scroll Area - items-start for top alignment with hidden scrollbar */}
                <div className="signature-preview-container signature-preview-checkerboard flex-grow overflow-x-auto overflow-y-auto p-6 flex items-start justify-center" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                  <div 
                    className={`transition-all duration-300 origin-top ${
                      previewMode === "mobile" ? "scale-[0.45]" : "scale-[0.65]"
                    }`}
                    style={{ width: "600px", maxWidth: "600px", minWidth: "600px" }}
                  >
                    {!isLoading && renderPreview()}
                    {isLoading && (
                      <div className="flex items-center justify-center p-12">
                        <span className="text-on-surface-variant">Loading template...</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom Action Triggers */}
              <div className="mt-6 flex justify-end gap-3">
                <Button variant="outline">Save Draft</Button>
                <Link href="/export" className="flex">
                  <Button variant="primary">
                    Continue to Export
                    <span className="material-symbols-outlined" data-icon="arrow_forward">
                      arrow_forward
                    </span>
                  </Button>
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Floating Mobile Sidebar Trigger (Bottom Left) */}
      <button
        onClick={() => setIsMobileSidebarOpen(true)}
        className="lg:hidden fixed bottom-6 left-6 w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center shadow-lg z-50 active:scale-95 transition-all hover:scale-105"
        title="Open Menu"
      >
        <span className="material-symbols-outlined text-[24px]">menu</span>
      </button>

      {/* Toast Notifications */}
      {toast.show && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={hideToast}
        />
      )}
    </>
  );
}
