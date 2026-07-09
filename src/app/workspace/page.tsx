"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Input } from "@/components/ui/Input";
import { Upload } from "@/components/ui/Upload";
import { Button } from "@/components/ui/Button";
import { Toast } from "@/components/ui/Toast";
import { BottomNavigation } from "@/components/layout/BottomNavigation";
import { TemplatePreston } from "@/templates/templatePreston";
import { TemplateFox } from "@/templates/templateFox";
import { EmployeeData } from "@/types/employee";
import { useCloudinary } from "@/hooks/useCloudinary";
import { useToast } from "@/hooks/useToast";
import { useAutoSignatureGeneration } from "@/hooks/useAutoSignatureGeneration";

type TemplateType = "template-preston" | "template-fox";

export default function WorkspacePage() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType>("template-preston");
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // ResizeObserver for responsive scaling of the preview card
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(600);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && window.innerWidth < 1024) {
        setIsSidebarCollapsed(true);
      } else if (window.innerWidth >= 1024) {
        setIsSidebarCollapsed(false);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  // Toast notifications
  const { toast, hideToast, success, error: showError } = useToast();

  // Cloudinary hooks for Preston
  const prestonLogo = useCloudinary();
  const prestonSignatureImage = useCloudinary();
  const prestonPhoneIcon = useCloudinary();
  const prestonEmailIcon = useCloudinary();
  const prestonWebsiteIcon = useCloudinary();

  // Cloudinary hooks for Fox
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

  // Preston specific separate state
  const [prestonEmployee, setPrestonEmployee] = useState<EmployeeData>({
    name: "",
    title: "",
    officePhone: "",
    email: "",
    website: "",
    signatureName: "",
    tagline: "",
    footerText: "",
    socialHandle: "",
    copyright: "",
  });

  // Fox specific separate state
  const [foxEmployee, setFoxEmployee] = useState<EmployeeData>({
    name: "",
    title: "",
    officePhone: "",
    officePhoneExt: "",
    email: "",
    website: "",
    socialLinks: [
      {
        platform: "Instagram",
        iconUrl: "https://res.cloudinary.com/df80crgrw/image/upload/v1783402544/instagram_ib69u0.png",
        profileUrl: "",
      },
      {
        platform: "Facebook",
        iconUrl: "https://res.cloudinary.com/df80crgrw/image/upload/v1783402543/communication_uhfex5.png",
        profileUrl: "",
      },
      {
        platform: "YouTube",
        iconUrl: "https://res.cloudinary.com/df80crgrw/image/upload/v1783402543/video_nghjk5.png",
        profileUrl: "",
      },
      {
        platform: "LinkedIn",
        iconUrl: "https://res.cloudinary.com/df80crgrw/image/upload/v1783402543/linkedin_tczug1.png",
        profileUrl: "",
      },
    ],
  });

  // Keep track of Cloudinary delete tokens in order to clear replaced assets
  const [deleteTokens, setDeleteTokens] = useState<Record<string, string>>({});

  // Create refs to always hold the latest states for async callbacks
  const prestonEmployeeRef = useRef(prestonEmployee);
  const foxEmployeeRef = useRef(foxEmployee);
  const deleteTokensRef = useRef(deleteTokens);

  useEffect(() => {
    prestonEmployeeRef.current = prestonEmployee;
  }, [prestonEmployee]);

  useEffect(() => {
    foxEmployeeRef.current = foxEmployee;
  }, [foxEmployee]);

  useEffect(() => {
    deleteTokensRef.current = deleteTokens;
  }, [deleteTokens]);

  // Auto-generate signature image when signature name changes (Preston template only)
  const autoSignatureGeneration = useAutoSignatureGeneration({
    signatureName: prestonEmployee.signatureName || "",
    enabled: selectedTemplate === "template-preston" && !isLoading,
    debounceMs: 800,
    onSuccess: (cloudinaryUrl, deleteToken) => {
      const currentPreston = prestonEmployeeRef.current;
      const currentTokens = deleteTokensRef.current;
      const oldUrl = currentPreston.signatureImage;
      const oldDeleteToken = (oldUrl && typeof oldUrl === "string") ? currentTokens[oldUrl] : undefined;

      setPrestonEmployee((prev) => ({
        ...prev,
        signatureImage: cloudinaryUrl,
      }));

      if (deleteToken) {
        setDeleteTokens((prev) => ({ ...prev, [cloudinaryUrl]: deleteToken as string }));
      }

      // Delete the obsolete signature image from Cloudinary
      if (oldUrl && typeof oldUrl === "string") {
        import("@/services/cloudinary").then(({ cloudinaryService }) => {
          cloudinaryService.deleteImage(oldUrl, oldDeleteToken);
        });
        setDeleteTokens((prev) => {
          const copy = { ...prev };
          delete copy[oldUrl];
          return copy;
        });
      }

      success("Signature image generated successfully!");
    },
    onError: (errorMessage) => {
      showError(`Signature generation failed: ${errorMessage}`);
    },
  });

  // Load selected template, states and tokens from localStorage on mount
  useEffect(() => {
    const savedTemplate = localStorage.getItem("selectedTemplate") as TemplateType;
    if (savedTemplate) {
      setSelectedTemplate(savedTemplate);
    }

    const savedPreston = localStorage.getItem("prestonEmployee");
    if (savedPreston) {
      try {
        setPrestonEmployee(JSON.parse(savedPreston));
      } catch (e) {
        console.error("Failed to parse saved preston employee data", e);
      }
    }

    const savedFox = localStorage.getItem("foxEmployee");
    if (savedFox) {
      try {
        setFoxEmployee(JSON.parse(savedFox));
      } catch (e) {
        console.error("Failed to parse saved fox employee data", e);
      }
    }

    const savedTokens = localStorage.getItem("cloudinaryDeleteTokens");
    if (savedTokens) {
      try {
        setDeleteTokens(JSON.parse(savedTokens));
      } catch (e) {
        console.error("Failed to parse saved delete tokens", e);
      }
    }

    setIsLoading(false);
  }, []);

  // Save states to localStorage on change
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("prestonEmployee", JSON.stringify(prestonEmployee));
    }
  }, [prestonEmployee, isLoading]);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("foxEmployee", JSON.stringify(foxEmployee));
    }
  }, [foxEmployee, isLoading]);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("cloudinaryDeleteTokens", JSON.stringify(deleteTokens));
    }
  }, [deleteTokens, isLoading]);

  // Upload handler which updates the state directly and cleans up old images from Cloudinary
  const handleUpload = async (
    file: File,
    cloudinaryHook: ReturnType<typeof useCloudinary>,
    template: "preston" | "fox",
    field: keyof EmployeeData
  ) => {
    const currentEmployee = template === "preston" ? prestonEmployeeRef.current : foxEmployeeRef.current;
    const oldUrl = currentEmployee[field];
    const oldDeleteToken = (oldUrl && typeof oldUrl === "string") ? deleteTokensRef.current[oldUrl] : undefined;

    const result = await cloudinaryHook.uploadImage(file);
    if (result) {
      success("Image uploaded successfully");
      const url = result.secure_url;
      
      if (template === "preston") {
        setPrestonEmployee((prev) => ({ ...prev, [field]: url }));
      } else {
        setFoxEmployee((prev) => ({ ...prev, [field]: url }));
      }

      if (result.delete_token) {
        setDeleteTokens((prev) => ({ ...prev, [url]: result.delete_token as string }));
      }

      if (oldUrl && typeof oldUrl === "string") {
        const { cloudinaryService } = await import("@/services/cloudinary");
        await cloudinaryService.deleteImage(oldUrl, oldDeleteToken);
        setDeleteTokens((prev) => {
          const copy = { ...prev };
          delete copy[oldUrl];
          return copy;
        });
      }
    } else if (cloudinaryHook.uploadState.error) {
      showError(cloudinaryHook.uploadState.error);
    }
  };

  const handleRemoveUpload = async (template: "preston" | "fox", field: keyof EmployeeData) => {
    const currentEmployee = template === "preston" ? prestonEmployeeRef.current : foxEmployeeRef.current;
    const oldUrl = currentEmployee[field];
    const oldDeleteToken = (oldUrl && typeof oldUrl === "string") ? deleteTokensRef.current[oldUrl] : undefined;

    if (template === "preston") {
      setPrestonEmployee((prev) => ({ ...prev, [field]: "" }));
    } else {
      setFoxEmployee((prev) => ({ ...prev, [field]: "" }));
    }

    if (oldUrl && typeof oldUrl === "string") {
      const { cloudinaryService } = await import("@/services/cloudinary");
      await cloudinaryService.deleteImage(oldUrl, oldDeleteToken);
      setDeleteTokens((prev) => {
        const copy = { ...prev };
        delete copy[oldUrl];
        return copy;
      });
      success("Image removed successfully");
    }
  };

  const handleSocialIconUpload = async (file: File, socialIndex: number) => {
    const oldUrl = foxEmployeeRef.current.socialLinks?.[socialIndex]?.iconUrl;
    const oldDeleteToken = (oldUrl && typeof oldUrl === "string") ? deleteTokensRef.current[oldUrl] : undefined;

    setFoxSocialIconUploads(prev => ({
      ...prev,
      [socialIndex]: { uploading: true, progress: 30, error: null, imageUrl: null }
    }));

    try {
      const { cloudinaryService } = await import("@/services/cloudinary");
      const validation = cloudinaryService.validateFile(file);
      
      if (!validation.valid) {
        throw new Error(validation.error);
      }

      const result = await cloudinaryService.uploadImage(file);
      
      setFoxSocialIconUploads(prev => ({
        ...prev,
        [socialIndex]: { uploading: false, progress: 100, error: null, imageUrl: result.secure_url }
      }));

      const newSocials = [...(foxEmployeeRef.current.socialLinks || [])];
      newSocials[socialIndex].iconUrl = result.secure_url;
      setFoxEmployee({ ...foxEmployeeRef.current, socialLinks: newSocials });

      if (result.delete_token) {
        setDeleteTokens((prev) => ({ ...prev, [result.secure_url]: result.delete_token as string }));
      }

      success("Social icon uploaded successfully");

      if (oldUrl && typeof oldUrl === "string") {
        await cloudinaryService.deleteImage(oldUrl, oldDeleteToken);
        setDeleteTokens((prev) => {
          const copy = { ...prev };
          delete copy[oldUrl];
          return copy;
        });
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Upload failed";
      setFoxSocialIconUploads(prev => ({
        ...prev,
        [socialIndex]: { uploading: false, progress: 0, error: errorMessage, imageUrl: null }
      }));
      showError(errorMessage);
    }
  };

  const resetSocialIconUpload = async (socialIndex: number) => {
    const oldUrl = foxEmployeeRef.current.socialLinks?.[socialIndex]?.iconUrl;
    const oldDeleteToken = (oldUrl && typeof oldUrl === "string") ? deleteTokensRef.current[oldUrl] : undefined;

    setFoxSocialIconUploads(prev => {
      const newState = { ...prev };
      delete newState[socialIndex];
      return newState;
    });

    const newSocials = [...(foxEmployeeRef.current.socialLinks || [])];
    newSocials[socialIndex].iconUrl = "";
    setFoxEmployee({ ...foxEmployeeRef.current, socialLinks: newSocials });

    if (oldUrl && typeof oldUrl === "string") {
      const { cloudinaryService } = await import("@/services/cloudinary");
      await cloudinaryService.deleteImage(oldUrl, oldDeleteToken);
      setDeleteTokens((prev) => {
        const copy = { ...prev };
        delete copy[oldUrl];
        return copy;
      });
    }
  };

  const capitalizeWords = (str: string): string => {
    return str
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const getEmailError = (email: string) => {
    if (email && !email.includes("@")) {
      return "Email must contain '@'";
    }
    return undefined;
  };

  // Render the correct template based on selection
  const renderPreview = () => {
    switch (selectedTemplate) {
      case "template-preston":
        return <TemplatePreston data={prestonEmployee} mode="signature" />;
      case "template-fox":
        return <TemplateFox data={foxEmployee} mode="signature" />;
      default:
        return <TemplatePreston data={prestonEmployee} mode="signature" />;
    }
  };

  // Render form fields based on selected template
  const renderForm = () => {
    // Preston & Co template
    if (selectedTemplate === "template-preston") {
      return (
        <form className="space-y-6 text-left" onSubmit={(e) => e.preventDefault()}>
          <Input
            label="Signature Name"
            id="signature_name"
            placeholder="Josh Preston"
            value={prestonEmployee.signatureName || ""}
            onChange={(e) => {
              const input = e.target;
              const start = input.selectionStart;
              const end = input.selectionEnd;
              const formatted = capitalizeWords(input.value);

              setPrestonEmployee((prev) => ({
                ...prev,
                signatureName: formatted,
                name: formatted,
              }));

              // Maintain caret position to prevent cursor jumps
              requestAnimationFrame(() => {
                input.setSelectionRange(start, end);
              });
            }}
            helperText={
              autoSignatureGeneration.isGenerating
                ? "🎨 Generating signature image..."
                : autoSignatureGeneration.error
                ? `❌ ${autoSignatureGeneration.error}`
                : prestonEmployee.signatureImage
                ? "✅ Signature image generated automatically"
                : "Type your signature name - image will be generated automatically"
            }
          />

          <Input
            label="Job Title"
            id="job_title"
            placeholder="DIRECTOR & BUYERS AGENT"
            value={prestonEmployee.title}
            onChange={(e) => {
              const words = e.target.value.split(" ").filter((w) => w.length > 0);
              if (words.length <= 4) {
                setPrestonEmployee({ ...prestonEmployee, title: e.target.value });
              }
            }}
            helperText="Maximum 4 words"
          />

          <Input
            label="Office Phone"
            id="office_phone"
            placeholder="0416968734"
            value={prestonEmployee.officePhone}
            onChange={(e) => {
              const sanitized = e.target.value.replace(/\D/g, "");
              setPrestonEmployee({ ...prestonEmployee, officePhone: sanitized });
            }}
            helperText="Numbers only"
          />

          <Input
            label="Email Address"
            id="email_address"
            type="email"
            placeholder="josh@prestonandco.com.au"
            value={prestonEmployee.email}
            onChange={(e) => setPrestonEmployee({ ...prestonEmployee, email: e.target.value })}
            error={getEmailError(prestonEmployee.email || "")}
          />

          <Input
            label="Website URL"
            id="website_url"
            placeholder="prestonandco.com.au"
            value={prestonEmployee.website}
            onChange={(e) => setPrestonEmployee({ ...prestonEmployee, website: e.target.value })}
          />

          <Input
            label="Tagline"
            id="tagline"
            placeholder="FROM COUNTRY TO THE COAST."
            value={prestonEmployee.tagline || ""}
            onChange={(e) => setPrestonEmployee({ ...prestonEmployee, tagline: e.target.value })}
          />

          <Input
            label="Footer Text"
            id="footer_text"
            placeholder="Proudly servicing Sunshine Coast & Surrounds"
            value={prestonEmployee.footerText || ""}
            onChange={(e) => setPrestonEmployee({ ...prestonEmployee, footerText: e.target.value })}
          />

          <Input
            label="Social Handle"
            id="social_handle"
            placeholder="@prestonandco_propertybuyers"
            value={prestonEmployee.socialHandle || ""}
            onChange={(e) => setPrestonEmployee({ ...prestonEmployee, socialHandle: e.target.value })}
          />

          <Input
            label="Copyright Text"
            id="copyright_text"
            placeholder="Copyright ©PRESTON & CO"
            value={prestonEmployee.copyright || ""}
            onChange={(e) => setPrestonEmployee({ ...prestonEmployee, copyright: e.target.value })}
          />

          <div className="space-y-4">
            <h3 className="font-headline-sm text-on-surface">Images</h3>
            <Upload 
              label="Logo Image (220x220)" 
              onFileSelect={(file) => handleUpload(file, prestonLogo, "preston", "logoImage")}
              uploading={prestonLogo.uploadState.uploading}
              progress={prestonLogo.uploadState.progress}
              imageUrl={prestonEmployee.logoImage || null}
              onRemove={() => handleRemoveUpload("preston", "logoImage")}
              error={prestonLogo.uploadState.error || undefined}
            />
            <Upload 
              label="Phone Icon (24x24)" 
              onFileSelect={(file) => handleUpload(file, prestonPhoneIcon, "preston", "phoneIcon")}
              uploading={prestonPhoneIcon.uploadState.uploading}
              progress={prestonPhoneIcon.uploadState.progress}
              imageUrl={prestonEmployee.phoneIcon || null}
              onRemove={() => handleRemoveUpload("preston", "phoneIcon")}
              error={prestonPhoneIcon.uploadState.error || undefined}
            />
            <Upload 
              label="Email Icon (24x24)" 
              onFileSelect={(file) => handleUpload(file, prestonEmailIcon, "preston", "emailIcon")}
              uploading={prestonEmailIcon.uploadState.uploading}
              progress={prestonEmailIcon.uploadState.progress}
              imageUrl={prestonEmployee.emailIcon || null}
              onRemove={() => handleRemoveUpload("preston", "emailIcon")}
              error={prestonEmailIcon.uploadState.error || undefined}
            />
            <Upload 
              label="Website Icon (24x24)" 
              onFileSelect={(file) => handleUpload(file, prestonWebsiteIcon, "preston", "websiteIcon")}
              uploading={prestonWebsiteIcon.uploadState.uploading}
              progress={prestonWebsiteIcon.uploadState.progress}
              imageUrl={prestonEmployee.websiteIcon || null}
              onRemove={() => handleRemoveUpload("preston", "websiteIcon")}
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
            value={foxEmployee.name}
            onChange={(e) => setFoxEmployee({ ...foxEmployee, name: e.target.value })}
          />

          <Input
            label="Job Title"
            id="job_title"
            placeholder="OPERATIONS ASSISTANT"
            value={foxEmployee.title}
            onChange={(e) => {
              const words = e.target.value.split(" ").filter((w) => w.length > 0);
              if (words.length <= 4) {
                setFoxEmployee({ ...foxEmployee, title: e.target.value });
              }
            }}
            helperText="Maximum 4 words"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Office Phone"
              id="office_phone"
              placeholder="5123271000"
              value={foxEmployee.officePhone}
              onChange={(e) => {
                const sanitized = e.target.value.replace(/\D/g, "");
                setFoxEmployee({ ...foxEmployee, officePhone: sanitized });
              }}
              helperText="Numbers only"
            />
            <Input
              label="Extension"
              id="extension"
              placeholder="129"
              value={foxEmployee.officePhoneExt || ""}
              onChange={(e) => {
                const sanitized = e.target.value.replace(/\D/g, "").slice(0, 3);
                setFoxEmployee({ ...foxEmployee, officePhoneExt: sanitized });
              }}
              helperText="Numbers only, maximum 3 digits"
            />
          </div>

          <Input
            label="Email Address"
            id="email_address"
            type="email"
            placeholder="victoria@thefoxalliance.com"
            value={foxEmployee.email}
            onChange={(e) => setFoxEmployee({ ...foxEmployee, email: e.target.value })}
            error={getEmailError(foxEmployee.email || "")}
          />

          <Input
            label="Website URL"
            id="website_url"
            placeholder="thefoxalliance.com"
            value={foxEmployee.website}
            onChange={(e) => setFoxEmployee({ ...foxEmployee, website: e.target.value })}
          />

          <div className="space-y-4">
            <h3 className="font-headline-sm text-on-surface">Images</h3>
            <Upload 
              label="Profile Headshot (130x130, circular)" 
              onFileSelect={(file) => handleUpload(file, foxHeadshot, "fox", "headshot")}
              uploading={foxHeadshot.uploadState.uploading}
              progress={foxHeadshot.uploadState.progress}
              imageUrl={foxEmployee.headshot || null}
              onRemove={() => handleRemoveUpload("fox", "headshot")}
              error={foxHeadshot.uploadState.error || undefined}
            />
            <Upload 
              label="Badge Overlay (Inc 5000 - 52x52)" 
              onFileSelect={(file) => handleUpload(file, foxBadgeOverlay, "fox", "badgeOverlay")}
              uploading={foxBadgeOverlay.uploadState.uploading}
              progress={foxBadgeOverlay.uploadState.progress}
              imageUrl={foxEmployee.badgeOverlay || null}
              onRemove={() => handleRemoveUpload("fox", "badgeOverlay")}
              error={foxBadgeOverlay.uploadState.error || undefined}
            />
            <Upload 
              label="Forbes Badge (100x100)" 
              onFileSelect={(file) => handleUpload(file, foxBadge, "fox", "badge")}
              uploading={foxBadge.uploadState.uploading}
              progress={foxBadge.uploadState.progress}
              imageUrl={foxEmployee.badge || null}
              onRemove={() => handleRemoveUpload("fox", "badge")}
              error={foxBadge.uploadState.error || undefined}
            />
            <Upload 
              label="Company Logo (320px wide)" 
              onFileSelect={(file) => handleUpload(file, foxLogo, "fox", "logoImage")}
              uploading={foxLogo.uploadState.uploading}
              progress={foxLogo.uploadState.progress}
              imageUrl={foxEmployee.logoImage || null}
              onRemove={() => handleRemoveUpload("fox", "logoImage")}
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
                    ...(foxEmployee.socialLinks || []),
                    { platform: "Social Platform", iconUrl: "", profileUrl: "" },
                  ];
                  setFoxEmployee({ ...foxEmployee, socialLinks: newSocials });
                }}
              >
                <span className="material-symbols-outlined text-[16px]">add</span>
                Add Social Icon
              </Button>
            </div>

            {(foxEmployee.socialLinks || []).map((social, socialIdx) => (
              <div key={socialIdx} className="border border-outline-variant rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-label-md text-on-surface font-semibold">Social Icon {socialIdx + 1}</span>
                  <button
                    type="button"
                    className="text-error animate-fade-in"
                    onClick={() => {
                      const newSocials = foxEmployee.socialLinks?.filter((_, i) => i !== socialIdx) || [];
                      setFoxEmployee({ ...foxEmployee, socialLinks: newSocials });
                    }}
                  >
                    <span className="material-symbols-outlined text-[20px]">delete</span>
                  </button>
                </div>
                <Upload 
                  label="Icon Image (24x24)" 
                  onFileSelect={(file) => handleSocialIconUpload(file, socialIdx)}
                  uploading={foxSocialIconUploads[socialIdx]?.uploading || false}
                  progress={foxSocialIconUploads[socialIdx]?.progress || 0}
                  imageUrl={social.iconUrl || foxSocialIconUploads[socialIdx]?.imageUrl || null}
                  onReplace={() => resetSocialIconUpload(socialIdx)}
                  error={foxSocialIconUploads[socialIdx]?.error || undefined}
                />
                <Input
                  label="Profile URL"
                  placeholder="https://instagram.com/username"
                  value={social.profileUrl}
                  onChange={(e) => {
                    const newSocials = [...(foxEmployee.socialLinks || [])];
                    newSocials[socialIdx].profileUrl = e.target.value;
                    setFoxEmployee({ ...foxEmployee, socialLinks: newSocials });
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

  const handleNewSignature = () => {
    window.location.href = "/#template-selection";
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
        onNewSignature={handleNewSignature}
      />

      {/* Main Canvas Area */}
      <main
        className={`transition-all duration-300 pt-16 min-h-screen bg-surface pl-0 ${
          isSidebarCollapsed ? "md:pl-20" : "md:pl-64"
        }`}
      >
        <div className="flex flex-col lg:flex-row min-h-[calc(100vh-64px)] overflow-hidden">
          {/* Left Form Section (40%) */}
          <section className="w-full lg:w-[40%] p-6 lg:p-10 pb-28 lg:pb-32 bg-white border-r border-outline-variant overflow-y-auto">
            <div className="max-w-md mx-auto pb-12">
              <div className="mb-10 text-left">
                <h1 className="font-headline-md text-on-surface mb-2 text-2xl font-bold">
                  Employee Details
                </h1>
                <p className="text-on-surface-variant font-body-md">
                  Fill in the professional information to populate the signature template.
                </p>
              </div>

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
                <div 
                  ref={containerRef}
                  className="signature-preview-container signature-preview-checkerboard flex-grow overflow-x-auto overflow-y-auto p-6 flex items-start justify-center" 
                  style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                >
                  <div 
                    className="transition-all duration-300 origin-top"
                    style={{ 
                      width: "600px", 
                      maxWidth: "600px", 
                      minWidth: "600px",
                      transform: `scale(${
                        previewMode === "mobile" 
                          ? Math.min((containerWidth - 48) / 600, 0.45) 
                          : Math.min((containerWidth - 48) / 600, 0.65)
                      })`,
                      transformOrigin: "top center"
                    }}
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
            </div>
          </section>
        </div>
      </main>

      {/* Floating Mobile Sidebar Trigger (Bottom Left) */}
      <button
        onClick={() => setIsMobileSidebarOpen(true)}
        className="md:hidden fixed bottom-6 left-6 w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center shadow-lg z-50 active:scale-95 transition-all hover:scale-105"
        title="Open Menu"
      >
        <span className="material-symbols-outlined text-[24px]">menu</span>
      </button>

      {/* Shared Bottom Navigation component */}
      <BottomNavigation
        step={2}
        backHref="/"
        nextHref="/export"
        isSidebarCollapsed={isSidebarCollapsed}
        statusText={`Editing ${selectedTemplate === "template-preston" ? "Preston & Co" : "Fox Alliance"}`}
      />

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
