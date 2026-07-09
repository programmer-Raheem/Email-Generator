import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export interface SidebarProps {
  activeItem?: "selection" | "workspace" | "review";
  onItemSelect?: (item: "selection" | "workspace" | "review") => void;
  onNewSignature?: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeItem = "selection",
  onItemSelect,
  onNewSignature,
  isCollapsed = false,
  onToggleCollapse,
  isMobileOpen = false,
  onMobileClose,
}) => {
  const getLinkClasses = (item: "selection" | "workspace" | "review") => {
    const base = "flex items-center rounded-lg font-label-md transition-all duration-200 border";
    const padding = isCollapsed ? "p-3 justify-center" : "px-stack-md py-3 gap-stack-md";
    if (activeItem === item) {
      return `${base} ${padding} bg-white/20 border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] text-white md:bg-primary/10 md:border-primary/20 md:text-primary md:font-semibold md:shadow-sm`;
    }
    return `${base} ${padding} text-white/80 md:text-on-surface-variant hover:bg-white/10 md:hover:bg-surface-container-high border-transparent`;
  };

  const handleSelectionClick = (e: React.MouseEvent) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      document.getElementById("template-selection")?.scrollIntoView({ behavior: "smooth" });
    }
    if (onMobileClose) onMobileClose();
  };

  return (
    <>
      {/* Mobile drawer backdrop */}
      {isMobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/45 backdrop-blur-sm z-40"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed md:fixed inset-y-0 md:top-0 md:left-0 md:h-screen md:pt-16 z-50 md:z-40 glass-panel flex flex-col transition-all duration-300 ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } ${isCollapsed ? "w-64 md:w-20" : "w-64"}`}
      >
        {/* Sidebar Header / Brand */}
        <div className="p-stack-lg border-b border-outline-variant md:border-outline-variant border-white/10 mb-stack-md flex items-center justify-center min-h-[72px]">
          {!isCollapsed ? (
            <div className="flex items-center justify-between w-full">
              <div className="flex flex-col text-left">
                <h2 className="font-headline-md text-headline-md text-white md:text-primary font-bold">
                  Signature
                </h2>
                <p className="font-label-md text-label-md text-white/80 md:text-on-surface-variant mt-1">
                  Enterprise Tool
                </p>
              </div>
              <button
                onClick={onToggleCollapse}
                className="hidden md:flex p-1.5 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-colors flex items-center justify-center"
                title="Collapse sidebar"
              >
                <span className="material-symbols-outlined text-[20px]" data-icon="menu">
                  menu
                </span>
              </button>
            </div>
          ) : (
            <button
              onClick={onToggleCollapse}
              className="p-1.5 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-colors flex items-center justify-center mx-auto"
              title="Expand sidebar"
            >
              <span className="material-symbols-outlined text-[20px]" data-icon="menu">
                menu_open
              </span>
            </button>
          )}
          {/* Close button for mobile drawer view */}
          {isMobileOpen && (
            <button
              onClick={onMobileClose}
              className="md:hidden p-1.5 text-white hover:bg-white/10 rounded-lg transition-colors flex items-center justify-center"
              title="Close sidebar"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          )}
        </div>

        {/* Nav Links */}
        <nav className="flex-grow px-stack-sm space-y-1 text-left">
          <Link
            className={getLinkClasses("selection")}
            href="/#template-selection"
            onClick={handleSelectionClick}
            title={isCollapsed ? "Selection" : undefined}
          >
            <span className="material-symbols-outlined" data-icon="dashboard">
              dashboard
            </span>
            {(!isCollapsed || isMobileOpen) && <span>Selection</span>}
          </Link>
          <Link
            className={getLinkClasses("workspace")}
            href="/workspace"
            onClick={onMobileClose}
            title={isCollapsed ? "Workspace" : undefined}
          >
            <span className="material-symbols-outlined" data-icon="edit_note">
              edit_note
            </span>
            {(!isCollapsed || isMobileOpen) && <span>Workspace</span>}
          </Link>
          <Link
            className={getLinkClasses("review")}
            href="/export"
            onClick={onMobileClose}
            title={isCollapsed ? "Review" : undefined}
          >
            <span className="material-symbols-outlined" data-icon="check_circle">
              check_circle
            </span>
            {(!isCollapsed || isMobileOpen) && <span>Review</span>}
          </Link>
        </nav>

        {/* Sidebar Footer */}
        <div className="flex flex-col gap-2 p-4 border-t border-white/10 md:border-t-0">
          {!isCollapsed || isMobileOpen ? (
            <>
              <div className="mb-4">
                <Button
                  variant="primary"
                  className="w-full py-3 gap-stack-sm"
                  onClick={() => {
                    if (onNewSignature) onNewSignature();
                    if (onMobileClose) onMobileClose();
                  }}
                >
                  <span className="material-symbols-outlined" data-icon="add">
                    add
                  </span>
                  New Signature
                </Button>
              </div>
              <div className="p-stack-lg border-t border-white/10 md:border-t md:border-outline-variant flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-full bg-white/20 text-white md:bg-secondary-container md:text-on-secondary-container flex items-center justify-center font-bold text-sm">
                  AR
                </div>
                <div className="flex flex-col text-left flex-1 min-w-0">
                  <span className="font-body-md text-white md:text-on-surface font-semibold truncate">
                    Abdul Raheem
                  </span>
                  <span className="font-label-md text-white/70 md:text-on-surface-variant text-[11px] truncate">
                    Admin Account
                  </span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flex justify-center mb-4">
                <Button
                  variant="primary"
                  className="w-12 h-12 rounded-full flex items-center justify-center p-0"
                  onClick={onNewSignature}
                  title="New Signature"
                >
                  <span className="material-symbols-outlined" data-icon="add">
                    add
                  </span>
                </Button>
              </div>
              <div className="p-stack-sm border-t border-outline-variant flex justify-center py-4">
                <div
                  className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold text-sm cursor-pointer hover:opacity-85 transition-opacity"
                  title="Abdul Raheem (Admin)"
                >
                  AR
                </div>
              </div>
            </>
          )}
        </div>
      </aside>
    </>
  );
};
