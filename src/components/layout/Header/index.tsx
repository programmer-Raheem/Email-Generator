import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { brandLogo } from "@/utils/templateImages";

export interface HeaderProps {
  activeTab?: "template" | "details" | "export";
}

export const Header: React.FC<HeaderProps> = ({ activeTab = "template" }) => {
  const getLinkClasses = (tab: "template" | "details" | "export") => {
    const base = "font-label-md text-label-md pb-1 transition-colors relative";
    if (activeTab === tab) {
      return `${base} text-on-primary border-b-2 border-on-primary`;
    }
    return `${base} text-on-primary/80 hover:text-on-primary`;
  };

  const handleTemplateClick = (e: React.MouseEvent) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      document.getElementById("template-selection")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="flex justify-between items-center px-container-padding h-16 w-full fixed top-0 z-50 bg-primary border-b border-primary-fixed-dim/30">
      <div className="flex items-center gap-stack-md">
        <Link href="/" className="flex items-center gap-3">
          {/* Essence Logo */}
          <div className="relative h-10 w-10 flex-shrink-0">
            <Image
              src={brandLogo}
              alt="Essence Logo"
              width={40}
              height={40}
              className="object-contain"
              priority
            />
          </div>
          {/* Brand Text */}
          <span className="font-display text-headline-md font-bold text-on-primary hover:opacity-90 transition-opacity">
            Essence Signature
          </span>
        </Link>
      </div>
      <nav className="hidden md:flex items-center gap-gutter h-full">
        <Link className={getLinkClasses("template")} href="/#template-selection" onClick={handleTemplateClick}>
          Template
        </Link>
        <Link className={getLinkClasses("details")} href="/workspace">
          Details
        </Link>
        <Link className={getLinkClasses("export")} href="/export">
          Export
        </Link>
      </nav>
      <div className="flex items-center">
        <button className="text-white hover:bg-white/10 p-2 rounded-full transition-colors flex items-center justify-center">
          <span className="material-symbols-outlined text-[24px]" data-icon="account_circle">
            account_circle
          </span>
        </button>
      </div>
    </header>
  );
};
