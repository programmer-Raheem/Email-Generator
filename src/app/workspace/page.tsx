"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Input } from "@/components/ui/Input";
import { Upload } from "@/components/ui/Upload";
import { Button } from "@/components/ui/Button";
import { TemplateOne } from "@/templates/templateOne";
import { EmployeeDetails } from "@/types/employee";

export default function WorkspacePage() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");

  // State holding employee details populated with default values from the Stitch template
  const [employee, setEmployee] = useState<EmployeeDetails>({
    name: "Jonathan Doe",
    role: "Senior Creative Director",
    email: "jonathan.doe@essence.com",
    phone: "+1 (555) 123-4567",
    ext: "ext. 402",
    mobile: "+1 (555) 987-6543",
    companyName: "www.essence.com", // Used as the Website URL in TemplateOne
  });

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

              {/* Avatar Headshot Upload */}
              <div className="mb-8">
                <Upload label="Headshot Photo" />
              </div>

              {/* Form Input Fields */}
              <form className="space-y-6 text-left" onSubmit={(e) => e.preventDefault()}>
                <Input
                  label="Full Name"
                  id="full_name"
                  placeholder="Jonathan Doe"
                  value={employee.name}
                  onChange={(e) => setEmployee({ ...employee, name: e.target.value })}
                />

                <Input
                  label="Job Title"
                  id="job_title"
                  placeholder="Senior Creative Director"
                  value={employee.role}
                  onChange={(e) => setEmployee({ ...employee, role: e.target.value })}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Office Phone"
                    id="office_phone"
                    placeholder="+1 (555) 000-0000"
                    value={employee.phone}
                    onChange={(e) => setEmployee({ ...employee, phone: e.target.value })}
                  />
                  <Input
                    label="Extension"
                    id="extension"
                    placeholder="ext. 123"
                    value={employee.ext}
                    onChange={(e) => setEmployee({ ...employee, ext: e.target.value })}
                  />
                </div>

                <Input
                  label="Mobile Phone"
                  id="mobile_phone"
                  placeholder="+1 (555) 000-0000"
                  value={employee.mobile}
                  onChange={(e) => setEmployee({ ...employee, mobile: e.target.value })}
                />

                <Input
                  label="Email Address"
                  id="email_address"
                  type="email"
                  placeholder="jonathan.d@essence.com"
                  value={employee.email}
                  onChange={(e) => setEmployee({ ...employee, email: e.target.value })}
                />

                <Input
                  label="Website URL"
                  id="website_url"
                  placeholder="www.essence.com"
                  value={employee.companyName}
                  onChange={(e) => setEmployee({ ...employee, companyName: e.target.value })}
                />
              </form>
            </div>
          </section>

          {/* Right Live Preview Section (60%) */}
          <section className="w-full lg:w-[60%] bg-[#f8fafc] flex items-center justify-center p-6 lg:p-12">
            <div className="w-full max-w-3xl">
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
                    className={`p-2 rounded-lg transition-colors ${previewMode === "desktop"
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
                    className={`p-2 rounded-lg transition-colors ${previewMode === "mobile"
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
              <div className="bg-white border border-outline-variant rounded-2xl shadow-sm overflow-hidden h-[700px] flex flex-col">
                <div className="h-10 bg-surface-container-low border-b border-outline-variant flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                </div>

                {/* Outer Scroll Area */}
                <div className="signature-preview-container flex-grow overflow-auto p-12 bg-white flex items-center justify-center">
                  <div
                    className={`w-full transition-all duration-300 ${previewMode === "mobile" ? "max-w-[320px]" : "max-w-[500px]"
                      }`}
                  >
                    <TemplateOne details={employee} mode="signature" />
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
    </>
  );
}
