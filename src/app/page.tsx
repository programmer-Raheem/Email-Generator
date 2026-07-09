"use client";

import React, { useState, useEffect, useRef } from "react";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { TemplateSelector } from "@/components/sections/TemplateSelector";
import { Button } from "@/components/ui/Button";
import { BottomNavigation } from "@/components/layout/BottomNavigation";

export default function Home() {
  // Setup selected template state, defaults to template-preston (Preston & Co)
  const [selectedTemplate, setSelectedTemplate] = useState<string>("template-preston");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);
  const selectionRef = useRef<HTMLDivElement>(null);

  // Set default collapsed state for tablet on mount/resize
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

  // Load selected template from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("selectedTemplate");
    if (saved) {
      setSelectedTemplate(saved);
    }
  }, []);

  // Save selected template to localStorage whenever it changes
  const handleSelectTemplate = (templateId: string) => {
    setSelectedTemplate(templateId);
    localStorage.setItem("selectedTemplate", templateId);
  };

  const getSelectionStatusText = () => {
    switch (selectedTemplate) {
      case "template-preston":
        return "Preston & Co selected";
      case "template-fox":
        return "Fox Alliance selected";
      default:
        return "No template selected";
    }
  };

  const handleNewSignature = () => {
    selectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* TopNavBar Header */}
      <Header activeTab="template" />

      {/* SideNavBar (Desktop Shell Only) */}
      <Sidebar
        activeItem="selection"
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        isMobileOpen={isMobileSidebarOpen}
        onMobileClose={() => setIsMobileSidebarOpen(false)}
        onNewSignature={handleNewSignature}
      />

      {/* Main Content Area */}
      <main
        className={`transition-all duration-300 pt-16 pb-24 min-h-screen pl-0 ${
          isSidebarCollapsed ? "md:pl-20" : "md:pl-64"
        }`}
      >
        {/* High-Impact Hero Section */}
        <section className="hero-video-container h-[400px] flex items-center justify-center relative">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=2070"
          >
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-working-at-a-clean-and-modern-office-4456-large.mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-[#131b2e]/80 to-[#131b2e]/40 z-10"></div>
          <div className="relative z-20 text-center px-container-padding max-w-4xl">
            <h1 className="text-white font-display text-4xl md:text-5xl lg:text-6xl mb-stack-md leading-tight">
              Elevate Every Interaction with Professional Signatures
            </h1>
            <p className="text-white/90 font-body-lg text-lg mb-stack-lg max-w-2xl mx-auto">
              Standardize your team's digital presence with enterprise-grade email templates designed for impact.
            </p>
            <Button
              variant="custom"
              className="bg-primary text-on-primary px-10 py-4 rounded-lg font-label-md text-lg hover:scale-105 transition-transform shadow-xl flex items-center gap-3 mx-auto"
              onClick={() => selectionRef.current?.scrollIntoView({ behavior: "smooth" })}
            >
              Generate Template
              <span className="material-symbols-outlined" data-icon="auto_awesome">
                auto_awesome
              </span>
            </Button>
          </div>
        </section>

        <div
          ref={selectionRef}
          className="max-w-5xl mx-auto px-container-padding py-stack-lg"
          id="template-selection"
        >
          <div className="mb-stack-lg text-left">
            <h1 className="font-display text-display text-on-surface mb-stack-sm">
              Step 1: Template Selection
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Choose a foundational layout for your professional identity. These templates are
              optimized for mobile and desktop email clients.
            </p>
          </div>

          {/* Template Grid */}
          <TemplateSelector
            selectedTemplate={selectedTemplate}
            onSelectTemplate={handleSelectTemplate}
          />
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

      {/* Floating Footer Action Bar */}
      <BottomNavigation
        step={1}
        nextHref="/workspace"
        isSidebarCollapsed={isSidebarCollapsed}
        statusText={getSelectionStatusText()}
        backLabel="Cancel"
        onBackClick={() => {
          setSelectedTemplate("template-preston");
          localStorage.setItem("selectedTemplate", "template-preston");
        }}
      />
    </>
  );
}
