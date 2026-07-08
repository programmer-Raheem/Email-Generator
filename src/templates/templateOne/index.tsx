import React from "react";
import { EmployeeDetails } from "@/types/employee";

export interface TemplateOneProps {
  details?: EmployeeDetails;
  mode?: "card" | "signature";
}

export const TemplateOne: React.FC<TemplateOneProps> = ({ details, mode = "signature" }) => {
  if (mode === "card") {
    // Mode for template selection screen preview card
    const name = details?.name || "Alex Rivera";
    const role = details?.role || "Senior Design Lead";
    const email = details?.email || "a.rivera@essence.com";
    const phone = details?.phone || "+1 (555) 092-3481";
    const avatarUrl =
      details?.avatarUrl ||
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAl_o8Ki3Zm5EaKZvtUzcHiKCYlnBHCvXvlPRG97BjlnK2UOPeshMq_KpQaTlTjhoZq9S8OssphGbmShHiX7Fgv9W-8TEU2CMGdflU74IA1P5FQieJGXQE1o-BwwDSmHY90x5bFfsro_VXIzHQbeg5Gy29IMmrhey7EjBW_w2ATjsh13k7V5vZV-3ez0STQes-TBhFATLhR2kxPyyS8B9Gv-tjvxUwkGrAqjbHUXsoWdKzFr6Gn9aMlnnjcgUBTeU_q8nhmwtz9FC4K";

    return (
      <div className="bg-surface-container p-6 rounded-lg border border-outline-variant flex items-center gap-6 text-left">
        <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0 border-2 border-white shadow-sm">
          <img
            className="w-full h-full object-cover"
            alt="A professional headshot of a person with a friendly expression, captured in a clean, brightly lit studio setting. The person is wearing minimalist business casual attire. The photography style is high-key with soft, even lighting and a neutral, pristine white background that reflects an enterprise minimalist aesthetic."
            src={avatarUrl}
          />
        </div>
        <div className="flex flex-col">
          <span className="font-headline-md text-primary text-lg">{name}</span>
          <span className="font-label-md text-on-surface-variant uppercase tracking-wider text-[10px]">
            {role}
          </span>
          <div className="mt-2 space-y-1">
            <div className="flex items-center gap-2 text-on-surface-variant text-xs">
              <span className="material-symbols-outlined text-[14px]" data-icon="mail">
                mail
              </span>
              <span>{email}</span>
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant text-xs">
              <span className="material-symbols-outlined text-[14px]" data-icon="phone">
                phone
              </span>
              <span>{phone}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default: Table-based HTML output for actual email client compatibility (Step 2 Preview Canvas)
  const name = details?.name || "Jonathan Doe";
  const role = details?.role || "Senior Creative Director";
  const email = details?.email || "jonathan.doe@essence.com";
  const phone = details?.phone || "+1 (555) 123-4567";
  const ext = details?.ext || "ext. 402";
  const mobile = details?.mobile || "+1 (555) 987-6543";
  const website = details?.companyName || "www.essence.com"; // Matches website inputs
  const avatarUrl =
    details?.avatarUrl ||
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCa4WKkQqIC4HROSJCTyrOtceLvjLm-jURg_fwn1plRz0P9pjycBhqILdyX4PtZcVp6FjBs10Kuy0lrcaiGRT0m3FPBoH9n2j87a8Nk7lIY-ruk3m6ZBLApIeuzkIdXaV0RHPuowjEBNTr2wo-hVXYtcMH-qe4wgWFME431-Qeun8yYDnydhhWmWmLQopxsd7Qx1oB-8biJpbFNJn5S_jpq-Qxd5RV2PUSHie4PqPU1nZZHJK7pkQJAd0pGNLVy6Tx6VNYJ-FRVf5IW";

  return (
    <div className="max-w-[500px]" id="rendered-signature">
      <table
        cellPadding="0"
        cellSpacing="0"
        style={{
          fontFamily: "'Inter', sans-serif",
          color: "#131b2e",
          borderCollapse: "collapse",
        }}
      >
        <tbody>
          <tr>
            <td
              style={{
                verticalAlign: "top",
                paddingRight: "24px",
                borderRight: "2px solid #004ac6",
              }}
            >
              <img
                className="w-24 h-24 rounded-full object-cover"
                alt="Professional studio portrait of a modern executive for a signature headshot. High-end soft lighting, neutral minimalist background, sophisticated corporate style with clear focus on facial features. Clean, premium finish with natural skin tones and a confident expression. Royal blue color accents in the environment."
                src={avatarUrl}
              />
            </td>
            <td style={{ verticalAlign: "top", paddingLeft: "24px" }}>
              <div style={{ marginBottom: "8px" }}>
                <div
                  id="preview-name"
                  style={{ fontSize: "20px", fontWeight: 700, color: "#004ac6", lineHeight: 1.2 }}
                >
                  {name}
                </div>
                <div
                  id="preview-title"
                  style={{ fontSize: "14px", fontWeight: 600, color: "#434655", marginTop: "2px" }}
                >
                  {role}
                </div>
              </div>
              <table
                cellPadding="0"
                cellSpacing="0"
                style={{ fontSize: "13px", color: "#434655", lineHeight: 1.6 }}
              >
                <tbody>
                  <tr>
                    <td style={{ paddingRight: "8px", fontWeight: 700, color: "#004ac6" }}>O</td>
                    <td id="preview-office">
                      {phone}{" "}
                      {ext && (
                        <span id="preview-ext" style={{ color: "#737686", marginLeft: "4px" }}>
                          {ext.startsWith("ext.") ? ext : `ext. ${ext}`}
                        </span>
                      )}
                    </td>
                  </tr>
                  {mobile && (
                    <tr>
                      <td style={{ paddingRight: "8px", fontWeight: 700, color: "#004ac6" }}>M</td>
                      <td id="preview-mobile">{mobile}</td>
                    </tr>
                  )}
                  <tr>
                    <td style={{ paddingRight: "8px", fontWeight: 700, color: "#004ac6" }}>E</td>
                    <td id="preview-email">{email}</td>
                  </tr>
                  <tr>
                    <td style={{ paddingRight: "8px", fontWeight: 700, color: "#004ac6" }}>W</td>
                    <td id="preview-website">{website}</td>
                  </tr>
                </tbody>
              </table>
              <div style={{ marginTop: "16px", display: "flex", gap: "8px" }}>
                <div
                  style={{
                    width: "24px",
                    height: "24px",
                    background: "#eaedff",
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: "16px", color: "#004ac6" }}>
                    link
                  </span>
                </div>
                <div
                  style={{
                    width: "24px",
                    height: "24px",
                    background: "#eaedff",
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: "16px", color: "#004ac6" }}>
                    alternate_email
                  </span>
                </div>
                <div
                  style={{
                    width: "24px",
                    height: "24px",
                    background: "#eaedff",
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: "16px", color: "#004ac6" }}>
                    share
                  </span>
                </div>
              </div>
            </td>
          </tr>
          <tr>
            <td colSpan={2} style={{ paddingTop: "24px" }}>
              <div
                style={{
                  fontSize: "10px",
                  color: "#737686",
                  fontStyle: "italic",
                  borderTop: "1px solid #e2e8f0",
                  paddingTop: "8px",
                  lineHeight: 1.4,
                }}
              >
                This email and any files transmitted with it are confidential and intended solely for the use of
                the individual or entity to whom they are addressed.
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};
