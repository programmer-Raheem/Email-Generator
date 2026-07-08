import React from "react";
import { EmployeeDetails } from "@/types/employee";

export interface TemplateTwoProps {
  details?: EmployeeDetails;
  mode?: "card" | "signature";
}

export const TemplateTwo: React.FC<TemplateTwoProps> = ({ details, mode = "signature" }) => {
  if (mode === "card") {
    // Mode for template selection screen preview card
    const name = details?.name || "Jordan Mitchell";
    const role = details?.role || "Executive Vice President";
    const location = details?.location || "London, UK";
    const companyName = details?.companyName || "ESSENCE";
    const avatarUrl =
      details?.avatarUrl ||
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDwPbUg7aGuvJfsKbc_ijvlF3h6pqM2rZfgOvlQyYq9n-nZQegs9aoVKK4ggjHJefaab-KVQERPIfpu3V65VkFKHPQWV4QiRO1t9j4GLt8KdNJAIKB_C8rq_1yV-dTpHesbwv5B5fixpSFi7toYhiMsuC8yDTROsyDQZyPsqTqITpIQ0Y44rBJgERULvruBT82PiRclqCfIYL5BkYESBsJi4MnVznDL-PUDErCcdn2t0Sc2War-fXII6__As6aFiL43THeMAxI1L0c3";

    return (
      <div className="bg-surface-container p-6 rounded-lg border border-outline-variant text-left">
        <div className="flex gap-4 mb-4">
          <div className="w-16 h-16 rounded overflow-hidden flex-shrink-0 border border-outline-variant">
            <img
              className="w-full h-full object-cover"
              alt="A professional corporate portrait of an executive looking confident and poised. The subject is centered in a square format with sharp focus. Lighting is directional and professional, creating subtle depth against a soft gray professional background. The overall mood is serious, trustworthy, and sophisticated, fitting for a classic enterprise tool."
              src={avatarUrl}
            />
          </div>
          <div className="flex flex-col justify-center text-left">
            <span className="font-bold text-on-surface text-base">{name}</span>
            <span className="font-body-md text-on-surface-variant italic">{role}</span>
          </div>
        </div>
        <div className="border-t border-outline-variant pt-3 flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-1 text-on-surface-variant text-xs">
            <span className="material-symbols-outlined text-[14px]" data-icon="location_on">
              location_on
            </span>
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-1 text-on-surface-variant text-xs font-bold">
            <span>{companyName}</span>
          </div>
          <div className="ml-auto flex gap-2">
            <span className="material-symbols-outlined text-[16px] text-primary" data-icon="public">
              public
            </span>
            <span className="material-symbols-outlined text-[16px] text-primary" data-icon="share">
              share
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Default: Table-based HTML output for Classic Corporate (Step 3 Export)
  const name = details?.name || "Alexander Sterling";
  const role = details?.role || "Head of Digital Strategy";
  const email = details?.email || "alex.sterling@essence.ai";
  const mobile = details?.mobile || "+1 (555) 012-3456";
  const website = details?.companyName || "www.essence.ai";
  const avatarUrl =
    details?.avatarUrl ||
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBlIdBQnHvpmCkc0mVPMem2eG0ng4BRfJ_krNp4L2R9fBOXXxXOfyzGvhkC4_rmUwS-I2YpfBB0JZFm5_R9tDqTNtpicWejbxbxvQ96u4kY2Kl82aJig5w98GCap335XW-9irF1mpQE9LB5DKm3jWm6tRdk1doGn6j04_HSTHmpgQH-Z63r-RF_BJjcu2hPq-nj2zUHHhb6fC_r1eNKmiL3YZvUMZdKYdJgHcf8rv-JWkKXYyAB21GwDImdjIEMppzeG3gSxGV7tn9O";

  return (
    <div className="bg-white p-8 shadow-xl rounded-sm border border-outline-variant w-full max-w-lg transition-transform duration-300">
      <table
        border={0}
        cellPadding="0"
        cellSpacing="0"
        style={{
          fontFamily: "'Inter', sans-serif",
          color: "#131b2e",
          width: "100%",
          textAlign: "left",
        }}
      >
        <tbody>
          <tr>
            <td valign="top" width="100">
              <img
                className="w-24 h-24 rounded-full object-cover border-2 border-primary"
                alt="A professional corporate headshot of a confident executive, lit with soft high-key lighting in a modern office studio. The background is a clean, neutral white. The subject is dressed in minimalist professional attire, exuding trust and expertise. High resolution, professional photography style."
                src={avatarUrl}
              />
            </td>
            <td width="24"></td>
            <td valign="top">
              <div style={{ fontSize: "20px", fontWeight: 700, color: "#004ac6", marginBottom: "2px" }}>
                {name}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#505f76",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  marginBottom: "12px",
                }}
              >
                {role}
              </div>
              <div style={{ height: "1px", backgroundColor: "#e2e8f0", width: "60px", marginBottom: "12px" }}></div>
              <table border={0} cellPadding="0" cellSpacing="0">
                <tbody>
                  {mobile && (
                    <tr>
                      <td style={{ paddingBottom: "6px" }}>
                        <span style={{ fontSize: "12px", fontWeight: 700, color: "#004ac6" }}>M:</span>
                        <span style={{ fontSize: "12px", color: "#434655" }}> {mobile}</span>
                      </td>
                    </tr>
                  )}
                  <tr>
                    <td style={{ paddingBottom: "6px" }}>
                      <span style={{ fontSize: "12px", fontWeight: 700, color: "#004ac6" }}>E:</span>
                      <span style={{ fontSize: "12px", color: "#434655" }}> {email}</span>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ paddingBottom: "16px" }}>
                      <span style={{ fontSize: "12px", fontWeight: 700, color: "#004ac6" }}>W:</span>
                      <span style={{ fontSize: "12px", color: "#434655" }}> {website}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div style={{ display: "flex", gap: "8px" }}>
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
                  <span className="material-symbols-outlined" style={{ fontSize: "14px", color: "#004ac6" }}>
                    share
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
                  <span className="material-symbols-outlined" style={{ fontSize: "14px", color: "#004ac6" }}>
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
                  <span className="material-symbols-outlined" style={{ fontSize: "14px", color: "#004ac6" }}>
                    public
                  </span>
                </div>
              </div>
            </td>
          </tr>
          <tr>
            <td colSpan={3} style={{ paddingTop: "24px" }}>
              <div style={{ fontSize: "10px", color: "#737686", borderTop: "1px solid #f1f5f9", paddingTop: "12px", lineHeight: 1.5 }}>
                CONFIDENTIALITY NOTICE: This message and any attachments are intended for the individual or entity to which it is addressed and may contain information that is privileged and confidential.
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};
