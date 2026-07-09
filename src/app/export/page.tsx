"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Button } from "@/components/ui/Button";
import { BottomNavigation } from "@/components/layout/BottomNavigation";
import { TemplatePreston } from "@/templates/templatePreston";
import { TemplateFox } from "@/templates/templateFox";
import { EmployeeData } from "@/types/employee";

export default function ExportPage() {
  const [showToast, setShowToast] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>("Copied to clipboard!");
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);
  const [selectedTemplate, setSelectedTemplate] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // States for each template
  const [prestonEmployee, setPrestonEmployee] = useState<EmployeeData | null>(null);
  const [foxEmployee, setFoxEmployee] = useState<EmployeeData | null>(null);

  // ResizeObserver for responsive scaling of the preview card
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(600);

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

  // Load selected template and separate employee data from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("selectedTemplate");
    if (saved) {
      setSelectedTemplate(saved);
    } else {
      setSelectedTemplate("template-preston"); // Default fallback
    }

    const savedPreston = localStorage.getItem("prestonEmployee");
    if (savedPreston) {
      try {
        setPrestonEmployee(JSON.parse(savedPreston));
      } catch (e) {
        console.error("Failed to parse saved preston data", e);
      }
    }

    const savedFox = localStorage.getItem("foxEmployee");
    if (savedFox) {
      try {
        setFoxEmployee(JSON.parse(savedFox));
      } catch (e) {
        console.error("Failed to parse saved fox data", e);
      }
    }

    setIsLoading(false);
  }, []);

  // Display toast message
  const triggerToast = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 2500);
  };

  // Get active template data
  const getActiveEmployeeData = () => {
    if (selectedTemplate === "template-preston") {
      return prestonEmployee;
    }
    if (selectedTemplate === "template-fox") {
      return foxEmployee;
    }
    return null;
  };

  // 1. Copies the actual styled element to clipboard as a rich text layout
  const handleCopySignature = async () => {
    const container = document.getElementById("rendered-signature-container");
    if (!container) return;
    try {
      const htmlContent = container.innerHTML;
      const plainText = container.innerText || "";
      const blobHtml = new Blob([htmlContent], { type: "text/html" });
      const blobText = new Blob([plainText], { type: "text/plain" });

      const clipboardItem = new ClipboardItem({
        "text/html": blobHtml,
        "text/plain": blobText,
      });
      await navigator.clipboard.write([clipboardItem]);
      triggerToast("Signature layout copied successfully!");
    } catch (err) {
      console.error("Failed to copy signature: ", err);
      try {
        const text = container.innerText || "";
        await navigator.clipboard.writeText(text);
        triggerToast("Signature text copied (fallback)!");
      } catch (innerErr) {
        console.error("Fallback copy failed: ", innerErr);
      }
    }
  };

  // 2. Copies the raw HTML string format to clipboard - COMPLETE HTML DOCUMENT
  const handleCopyHTML = async () => {
    try {
      let completeHTML = "";
      const activeData = getActiveEmployeeData();
      
      if (selectedTemplate === "template-preston" && activeData) {
        const { generatePrestonFullHTML } = await import("@/templates/templatePreston");
        completeHTML = generatePrestonFullHTML(activeData);
      } else if (selectedTemplate === "template-fox" && activeData) {
        const { generateFoxFullHTML } = await import("@/templates/templateFox");
        completeHTML = generateFoxFullHTML(activeData);
      } else {
        const container = document.getElementById("rendered-signature-container");
        if (!container) return;
        const innerHTML = container.innerHTML;
        completeHTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Email Signature</title>
</head>
<body style="margin: 0; padding: 24px; font-family: sans-serif;">
  ${innerHTML}
</body>
</html>`;
      }
      
      await navigator.clipboard.writeText(completeHTML);
      triggerToast("Complete HTML document copied to clipboard!");
    } catch (err) {
      console.error("Failed to copy HTML code: ", err);
    }
  };

  // 3. Initiates download of a standalone signature.html file WITH COMPLETE HTML DOCUMENT
  const handleDownloadHTML = async () => {
    try {
      let fullHtmlContent = "";
      const activeData = getActiveEmployeeData();
      
      if (selectedTemplate === "template-preston" && activeData) {
        const { generatePrestonFullHTML } = await import("@/templates/templatePreston");
        fullHtmlContent = generatePrestonFullHTML(activeData);
      } else if (selectedTemplate === "template-fox" && activeData) {
        const { generateFoxFullHTML } = await import("@/templates/templateFox");
        fullHtmlContent = generateFoxFullHTML(activeData);
      } else {
        const container = document.getElementById("rendered-signature-container");
        if (!container) return;
        const innerHTML = container.innerHTML;
        fullHtmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Email Signature</title>
</head>
<body style="margin: 0; padding: 24px; font-family: sans-serif;">
  ${innerHTML}
</body>
</html>`;
      }

      const blob = new Blob([fullHtmlContent], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      const downloadLink = document.createElement("a");
      downloadLink.href = url;
      downloadLink.download = "signature.html";
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Failed to download HTML: ", err);
    }
  };

  // 4. Client-side PNG Capture
  const handleExportAsImage = async () => {
    const container = document.getElementById("rendered-signature-container");
    if (!container) return;

    try {
      triggerToast("Generating PNG image... Please wait.");
      const { toPng } = await import("html-to-image");

      // Wait for all images inside the container to be fully loaded
      const images = container.getElementsByTagName("img");
      const promises = Array.from(images).map(
        (img) =>
          new Promise((resolve) => {
            if (img.complete) resolve(true);
            else {
              img.onload = () => resolve(true);
              img.onerror = () => resolve(true);
            }
          })
      );
      await Promise.all(promises);

      // Perform PNG rendering with default scale to ensure sharpness
      const dataUrl = await toPng(container, {
        backgroundColor: "#ffffff",
        style: {
          transform: "scale(1)",
          transformOrigin: "top left",
          width: "600px",
        },
        width: 600,
        height: container.offsetHeight,
        cacheBust: true,
        skipFonts: true,
        styleSheetsFilter: (sheet: CSSStyleSheet) => {
          try {
            const rules = sheet.cssRules;
            return true;
          } catch (e) {
            return false;
          }
        },
      } as any);

      const downloadLink = document.createElement("a");
      downloadLink.download = `${selectedTemplate}-signature.png`;
      downloadLink.href = dataUrl;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      triggerToast("Signature exported as PNG successfully!");
    } catch (error) {
      console.error("Failed to export signature as image:", error);
      triggerToast("Image export failed. Clean up cache and try again.");
    }
  };

  // Interactive mouse tilt calculations
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const cardRect = e.currentTarget.getBoundingClientRect();
    const xCoord = e.clientX - cardRect.left;
    const yCoord = e.clientY - cardRect.top;
    const xCenter = cardRect.width / 2;
    const yCenter = cardRect.height / 2;

    const rotateX = (yCoord - yCenter) / 45;
    const rotateY = (xCenter - xCoord) / 45;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`,
      transition: "transform 0.05s ease-out",
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`,
      transition: "transform 0.4s ease-out",
    });
  };

  const handleNewSignature = () => {
    window.location.href = "/#template-selection";
  };

  return (
    <>
      {/* Top Header */}
      <Header activeTab="export" />

      {/* Mobile-only Sidebar drawer */}
      <div className="md:hidden">
        <Sidebar
          activeItem="review"
          isCollapsed={true}
          isMobileOpen={isMobileSidebarOpen}
          onMobileClose={() => setIsMobileSidebarOpen(false)}
          onNewSignature={handleNewSignature}
        />
      </div>

      {/* Main Full-Width Content Container */}
      <main className="pt-24 pb-32 px-container-padding max-w-7xl mx-auto min-h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Success Details & Action List (5 Cols) */}
          <div className="lg:col-span-5 space-y-stack-lg text-left">
            <div className="bg-surface-container-low p-stack-lg rounded-xl border border-outline-variant flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-on-primary-container text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  check_circle
                </span>
              </div>
              <div>
                <h1 className="font-headline-md text-headline-md text-on-surface font-semibold">
                  Your signature is ready!
                </h1>
                <p className="text-on-surface-variant font-body-md">
                  Optimized for all major email clients.
                </p>
              </div>
            </div>

            <div className="space-y-stack-md">
              <h2 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                Export Actions
              </h2>
              {/* Stacked on Mobile, Inline on Desktop */}
              <div className="flex flex-col md:flex-row gap-3">
                <Button
                  onClick={handleCopySignature}
                  variant="primary"
                  className="flex-1 h-12 gap-2 text-sm shadow-sm active:scale-[0.98] transition-transform"
                >
                  <span className="material-symbols-outlined text-[18px]">content_copy</span>
                  Copy Signature
                </Button>
                <Button
                  onClick={handleCopyHTML}
                  variant="outline"
                  className="flex-1 h-12 gap-2 text-sm active:scale-[0.98] transition-transform"
                >
                  <span className="material-symbols-outlined text-[18px]">code</span>
                  Copy HTML
                </Button>
              </div>
              <Button
                onClick={handleDownloadHTML}
                variant="custom"
                className="w-full h-12 border-2 border-primary text-primary font-semibold hover:bg-primary-fixed active:scale-[0.98] transition-all rounded-lg flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">download</span>
                Download HTML File
              </Button>
              <Button
                onClick={handleExportAsImage}
                variant="custom"
                className="w-full h-12 border-2 border-primary text-primary font-semibold hover:bg-primary-fixed active:scale-[0.98] transition-all rounded-lg flex items-center justify-center gap-2 mt-3"
              >
                <span className="material-symbols-outlined text-[18px]">image</span>
                Export as Image
              </Button>
            </div>

            <div className="p-stack-md bg-surface-container rounded-lg border-l-4 border-primary">
              <p className="font-label-md text-label-md text-on-surface flex items-center gap-2 mb-2 font-semibold">
                <span className="material-symbols-outlined text-[18px]">help_center</span>
                Implementation Help
              </p>
              <p className="text-on-surface-variant font-body-md text-xs leading-relaxed">
                Instructions for Outlook, Gmail, and Apple Mail are included in the downloaded bundle.
                For direct copy, ensure you paste with formatting kept intact inside your email signature settings.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4">
              <div className="flex flex-col items-center gap-2 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all cursor-help">
                <img
                  className="w-8 h-8 object-contain"
                  alt="Outlook Logo"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA65p6x7L9rtPktLK2CAyz17iN4PCXuWqXjU3afqZ2pANt8Psw7EAfLpvLGSg0dwupRZTp_TWcpdYupY2R4inYwRWRniElHfRIzVsfexwm2zcrcZG3MN5_-kESYAKP3i1fP3IWCZRXTItpzsPSfhAP5rTWcNwz-syxolrLs9Z1Sg0pIcmIulgxymRf5uWVGj8ZRA7kTJ7LW7ahQKWu77T1v0kBc-QEnn_Bo0oddEtzRzxZKq-lgMOAtYXVHxHC7I3qNn8xT8XjAB8ZQ"
                />
                <span className="text-[10px] font-label-md font-bold tracking-wider text-on-surface-variant">OUTLOOK</span>
              </div>
              <div className="flex flex-col items-center gap-2 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all cursor-help">
                <img
                  className="w-8 h-8 object-contain"
                  alt="Gmail Logo"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAodX8jbnbxZTFV57TCO07LnYzYMoLmNEsPOPKTs-NDsBdy9M8pX0lZRm_-7yHeXF1PoKt0mrWtv7XlTzZgB9OtIKNRSXKtEs5sWDtfSfyI8Odl5h1ILFThDx7pv50sXxwDyndzFk1jMi0HzdZJUc-7DgRTfkkYMRtvHDTNMKYiXvCjyntDKiCaz4o-UKrTLFJVMoVMe7XDOku64856iGHFpTfKF-WMdZCEGP7G1MNinPxcKyaA2i29EzuKNr78bFo8-xHX_gWvyyUb"
                />
                <span className="text-[10px] font-label-md font-bold tracking-wider text-on-surface-variant">GMAIL</span>
              </div>
              <div className="flex flex-col items-center gap-2 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all cursor-help">
                <img
                  className="w-8 h-8 object-contain"
                  alt="Apple Mail Logo"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtxClll21uop_SRzd71GWa_Ts7gLRotS8nIga8no3Rvwa9fZLFdoxCQshBeKjSpb5Sy0JXfVVx5aACgWC1uLdMoVu3ond3EnJBNq3U8Ncq4_lpcBvgVetQK6a68zBUYzNHVNJpti1Fr39E57KZ3oEOtte8OyONbVA8dLUmSDXdvJP84cy1F7swZnpspq88pIEMJiCyxUJsIYLYzIgTe_DDONxwjtKXOYyNMhAOgDL0SuF6QW8Awl8RsRJDiUj8KhWeQvYNP_QArn-d"
                />
                <span className="text-[10px] font-label-md font-bold tracking-wider text-on-surface-variant">APPLE MAIL</span>
              </div>
            </div>
          </div>

          {/* Right Column: Specular 3D Preview Frame (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-outline-variant rounded-xl overflow-hidden shadow-sm">
              <div className="bg-surface-container-high px-stack-md py-stack-sm border-b border-outline-variant flex justify-between items-center">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-error opacity-40"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-tertiary opacity-40"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-primary opacity-40"></div>
                </div>
                <span className="font-label-md text-[10px] tracking-widest text-on-surface-variant uppercase font-bold">
                  Final Preview 1:1 Scale
                </span>
                <div className="w-10"></div>
              </div>

              {/* Viewport Card Container */}
              <div
                ref={containerRef}
                className="signature-preview-checkerboard p-4 sm:p-8 min-h-[500px] flex items-start justify-center overflow-auto cursor-crosshair"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{ backgroundColor: "#ffffff" }}
              >
                {/* Specular Tilting Shell */}
                <div
                  style={{
                    ...tiltStyle,
                    transform: `${tiltStyle.transform || ""} scale(${Math.min((containerWidth - 48) / 600, 1)})`,
                    transformOrigin: "top center",
                  }}
                  className="w-[600px] transition-transform duration-200"
                >
                  <div id="rendered-signature-container">
                    {!isLoading && (
                      <>
                        {selectedTemplate === "template-preston" && prestonEmployee && (
                          <TemplatePreston data={prestonEmployee} mode="signature" />
                        )}
                        {selectedTemplate === "template-fox" && foxEmployee && (
                          <TemplateFox data={foxEmployee} mode="signature" />
                        )}
                      </>
                    )}
                    {isLoading && (
                      <div className="flex items-center justify-center p-12">
                        <span className="text-on-surface-variant">Loading template...</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Scale Metadata Indicators */}
            <div className="mt-stack-md flex justify-between items-center px-2">
              <div className="flex items-center gap-4">
                <span className="font-label-md text-[10px] text-on-surface-variant flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">aspect_ratio</span>
                  480 x 240 PX
                </span>
                <span className="font-label-md text-[10px] text-on-surface-variant flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">file_present</span>
                  12.4 KB
                </span>
              </div>
              <Link href="/workspace">
                <button className="text-primary font-label-md text-label-md flex items-center gap-1 hover:underline">
                  <span className="material-symbols-outlined text-[18px]">edit</span>
                  Edit Details
                </button>
              </Link>
            </div>
          </div>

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
        step={3}
        backHref="/workspace"
        fullWidth={true}
        statusText="Export & Review"
      />

      {/* Floating Copy Confirmation Toast */}
      <div
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface px-6 py-3 rounded-full font-label-md text-label-md transition-all duration-300 flex items-center gap-2 z-50 ${
          showToast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <span className="material-symbols-outlined text-[18px]">content_copy</span>
        <span>{toastMessage}</span>
      </div>
    </>
  );
}
