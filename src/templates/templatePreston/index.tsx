import React from "react";
import { EmployeeData } from "@/types/employee";
import { mergeEmployeeData } from "@/utils/mergeData";

export interface TemplatePrestonProps {
  data?: EmployeeData;
  mode?: "card" | "signature";
}

// Helper function to generate FULL HTML for download
export const generatePrestonFullHTML = (data?: EmployeeData): string => {
  const defaultData: EmployeeData = {
    name: "Josh Preston",
    title: "DIRECTOR & BUYERS AGENT",
    signatureName: "Josh Preston",
    officePhone: "0416 968 734",
    email: "josh@prestonandco.com.au",
    website: "prestonandco.com.au",
    logoImage: "https://res.cloudinary.com/dgstbxgwt/image/upload/v1782307236/Logo_Frame_ihib31.png",
    phoneIcon: "https://res.cloudinary.com/df80crgrw/image/upload/v1782294741/Frame_1984078845_qh5qcj.png",
    emailIcon: "https://res.cloudinary.com/df80crgrw/image/upload/v1782294740/Frame_1984078844_ylgqyt.png",
    websiteIcon: "https://res.cloudinary.com/df80crgrw/image/upload/v1782294740/Frame_1984078843_levghf.png",
    tagline: "FROM COUNTRY TO THE COAST.",
    footerText: "Proudly servicing Sunshine Coast & Surrounds",
    socialHandle: "@prestonandco_propertybuyers",
    copyright: "Copyright ©PRESTON & CO",
  };
  
  const employeeData = mergeEmployeeData(defaultData, data);
  const signatureName = employeeData.signatureName || employeeData.name;
  const phoneFormatted = employeeData.officePhone.replace(/\s/g, '');
  const instagramHandle = employeeData.socialHandle?.replace('@', '') || 'prestonandco_propertybuyers';
  
  // Return COMPLETE original HTML document with all meta tags, styles, and Outlook conditionals
  return `<!DOCTYPE html>
<html xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office" lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="color-scheme" content="light dark">
    <meta name="supported-color-schemes" content="light dark">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="x-apple-disable-message-reformatting">
    <title>Preston & Co - Email Signature</title>

    <style>
        /* Custom font imports for browser preview - will be replaced with image in email export */
        @import url('https://fonts.googleapis.com/css2?family=Encode+Sans:wght@400;500;700&family=Roboto:wght@400;500&family=Inter:wght@400;500&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');
        
        /* Charlotte Veronica Script Font - for browser preview */
        @font-face {
          font-family: 'Charlotte Veronica Script';
          src: url('/fonts/CharlotteVeronica-Script.woff2') format('woff2'),
               url('/fonts/CharlotteVeronica-Script.woff') format('woff'),
               url('/fonts/CharlotteVeronica-Script.ttf') format('truetype');
          font-weight: normal;
          font-style: normal;
          font-display: swap;
        }
        
        .signature-name-text {
          /* Email clients will use signature image instead - this is for browser preview only */
          font-family: 'Charlotte Veronica Script', 'Great Vibes', cursive, 'Brush Script MT', cursive;
          font-size: 48px;
          color: #353a3d;
          line-height: 1.2;
          font-weight: normal;
          letter-spacing: 0;
          padding: 0;
          margin: 0;
          white-space: nowrap;
        }
        
        /* Reset and client-specific overrides */
        * {
            -ms-text-size-adjust: 100%;
            -webkit-text-size-adjust: 100%;
        }

        table,
        td {
            border-collapse: collapse;
            mso-table-lspace: 0pt !important;
            mso-table-rspace: 0pt !important;
        }

        img {
            -ms-interpolation-mode: bicubic;
        }

        body {
            margin: 0;
            padding: 0;
            background-color: #ffff;
            font-family: 'Encode Sans', Arial, sans-serif !important;
        }

        img {
            border: 0;
            height: auto;
            line-height: 100%;
            outline: none;
            text-decoration: none;
            -ms-interpolation-mode: bicubic;
            display: block;
        }

        a {
            text-decoration: none;
        }

        a[x-apple-data-detectors] {
            color: inherit !important;
            text-decoration: none !important;
            font-size: inherit !important;
            font-family: inherit !important;
            font-weight: inherit !important;
            line-height: inherit !important;
        }

        .content {
            max-width: 600px;
            background-color: #ffffff;
            margin: 0 auto;
            overflow: hidden;
        }

        .gmail-fix {
            display: none !important;
            max-height: 0px;
            overflow: hidden;
        }

        .container {
            width: 100%;
            table-layout: fixed;
            background-color: #f6f3ec;
            padding: 0;
            margin: 0;
        }

        /* --- Mobile responsive: stack layout, scale sizes --- */
        @media only screen and (max-width: 480px) {
            .signature-wrapper {
                width: 100% !important;
                max-width: 100% !important;
                padding: 8px 10px !important;
            }
            
            .signature-name-text {
                font-size: 36px !important;
            }

            .logo-card-cell {
                width: 100% !important;
                height: auto !important;
                display: block !important;
                padding: 16px 20px !important;
                border-radius: 8px 8px 0 0 !important;
                box-sizing: border-box;
                background-color: #353A3D !important;
            }

            .spacer-cell,
            .divider-cell {
                display: none !important;
                width: 0 !important;
                height: 0 !important;
                font-size: 0 !important;
                line-height: 0 !important;
                padding: 0 !important;
            }

            .content-cell {
                width: 100% !important;
                padding: 12px 16px 8px 16px !important;
                display: block !important;
                box-sizing: border-box;
            }

            .role-text {
                font-size: 10px !important;
                letter-spacing: 2px !important;
                white-space: normal !important;
                padding-top: 6px !important;
            }

            .contact-text {
                font-size: 13px !important;
            }

            .tagline-text {
                font-size: 10px !important;
                letter-spacing: 2px !important;
                padding: 10px 0 2px 0 !important;
                text-align: center !important;
                width: 100% !important;
                padding-left: 0 !important;
            }

            .footer-cell {
                font-size: 9px !important;
                padding: 8px 12px !important;
                text-align: center !important;
            }

            .full-divider {
                width: 100% !important;
                display: block !important;
            }

            .tagline-wrapper {
                text-align: center !important;
            }
        }
    </style>

    <!--[if mso]>
    <noscript>
        <xml>
            <o:OfficeDocumentSettings>
                <o:PixelsPerInch>96</o:PixelsPerInch>
            </o:OfficeDocumentSettings>
        </xml>
    </noscript>
    <style>
        table, td { mso-table-lspace: 0pt !important; mso-table-rspace: 0pt !important; }
        body, .cta-strong { mso-line-height-rule: exactly; }
        .mso-hide { mso-hide: all !important; }
    </style>
    <![endif]-->
</head>

<body style="margin: 0; padding: 0; background-color: #ffff; font-family: 'Sora', Arial, sans-serif;">
    <div class="mso-hide" style="font-family: 'Inter', Arial, sans-serif; display: none; max-height: 0px; overflow: hidden; mso-hide: all !important;">
        Email Signature for ${employeeData.name}, ${employeeData.title} at Preston & Co Property Buyers. Contact: ${employeeData.officePhone} | Email: ${employeeData.email}
    </div>

    <center class="container" style="width: 100%; table-layout: fixed; background-color: #ffff; padding-top: 30px; padding-bottom: 10px;">
        <div style="max-width: 600px; margin: 0 auto; width: 100%; border-radius: 16px; overflow: hidden;" class="email-container">
            <!--[if mso]>
            <table role="presentation" width="600" border="0" cellspacing="0" cellpadding="0" align="center" style="width:600px; border-radius: 16px;">
            <tr>
            <td style="border-radius: 16px; overflow: hidden;">
            <![endif]-->
            <table class="content" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #F6F5F4; margin: 0 auto; width: 100%; border-collapse: collapse;">
                <tr>
                    <td style="padding: 16px 20px 4px 20px">
                        <table cellpadding="0" cellspacing="0" border="0" width="100%" style="width: 100%; border-collapse: collapse">
                            <tr>
                                <td rowspan="4" align="center" valign="middle" width="220" height="220" class="logo-card-cell" bgcolor="#353A3D" style="width: 220px; height: 220px; background-color: #353a3d; background-image: linear-gradient(#353a3d, #353a3d); border-radius: 8px; padding: 3px; box-sizing: border-box;">
                                    <img mc:edit="header_banner" crossorigin="anonymous" src="${employeeData.logoImage}" width="220" style="display: block; width: 220px; max-width: 220px; height: auto; border-radius: 6px;" alt="Preston & Co Logo" border="0">
                                </td>
                                <td rowspan="4" width="16" class="spacer-cell" style="width: 16px; font-size: 1px; line-height: 1px">&nbsp;</td>
                                <td valign="top" width="2" class="divider-cell" style="width: 1.5px; padding-top: 2px">
                                    <table cellpadding="0" cellspacing="0" border="0" width="2" style="width: 1.5px; height: 205px">
                                        <tr>
                                            <td height="205" bgcolor="#DCBB9A" style="font-size: 1px; line-height: 1px; height: 205px; background-color: #dcbb9a;">&nbsp;</td>
                                        </tr>
                                    </table>
                                </td>
                                <td width="16" class="spacer-cell" style="width: 16px; font-size: 1px; line-height: 1px">&nbsp;</td>
                                <td valign="top" width="299" class="content-cell" style="width: 299px; padding-top: 4px; box-sizing: border-box">
                                    <table cellpadding="0" cellspacing="0" border="0" width="100%" style="width: 100%">
                                        <tr>
                                            <td style="padding: 0; margin: 0;">
                                                ${employeeData.signatureImage 
                                                  ? `<img crossorigin="anonymous" src="${employeeData.signatureImage}" alt="${signatureName}" style="display: block; height: 48px; width: auto; border: 0; max-width: 100%;" />`
                                                  : `<span style="font-family: 'Brush Script MT', 'Lucida Handwriting', 'Apple Chancery', cursive; font-size: 48px; color: #353a3d; line-height: 1.2; font-weight: normal; letter-spacing: 0; padding: 0; margin: 0; white-space: nowrap; display: inline-block;">${signatureName}</span>`
                                                }
                                            </td>
                                        </tr>
                                        <tr>
                                            <td class="role-text" style="font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 13px; font-weight: 500; color: #353a3d; letter-spacing: 2px; text-transform: uppercase; padding-bottom: 0; line-height: 1.2; white-space: nowrap; padding-top: 6px;">
                                                ${employeeData.title}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style="padding-top: 10px; padding-bottom: 12px">
                                                <table cellpadding="0" cellspacing="0" border="0" width="60" style="width: 60px">
                                                    <tr>
                                                        <td height="1" bgcolor="#DCBB9A" style="font-size: 1px; line-height: 1.5px; height: 1.5px; background-color: #dcbb9a;"></td>
                                                    </tr>
                                                </table>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style="padding-bottom: 6px">
                                                <table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse">
                                                    <tr>
                                                        <td align="center" valign="middle" width="24" height="24" style="width: 24px; height: 24px; line-height: 0; font-size: 1px;">
                                                            <img crossorigin="anonymous" src="${employeeData.phoneIcon}" width="24" height="24" alt="Phone" style="display: block; border: 0; outline: none;" />
                                                        </td>
                                                        <td width="12" style="width: 12px; font-size: 1px; line-height: 1px">&nbsp;</td>
                                                        <td valign="middle" class="contact-text" style="font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 13px; color: #353a3d; font-weight: 400;">
                                                            <strong style="color: #353a3d; font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 13px; font-weight: 400; text-decoration: none;">
                                                                <a href="tel:${phoneFormatted}" style="color: #353a3d; text-decoration: none; font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 13px; font-weight: 400;">
                                                                    ${employeeData.officePhone}
                                                                </a>
                                                            </strong>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td colspan="3" height="8" style="height: 8px; font-size: 1px; line-height: 1px">&nbsp;</td>
                                                    </tr>
                                                    <tr>
                                                        <td align="center" valign="middle" width="24" height="24" style="width: 24px; height: 24px; line-height: 0; font-size: 1px;">
                                                            <img crossorigin="anonymous" src="${employeeData.emailIcon}" width="24" height="24" alt="Email" style="display: block; border: 0; outline: none;" />
                                                        </td>
                                                        <td width="12" style="width: 12px; font-size: 1px; line-height: 1px">&nbsp;</td>
                                                        <td valign="middle" class="contact-text" style="font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 13px; color: #353a3d; font-weight: 400;">
                                                            <strong style="color: #353a3d; font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 13px; font-weight: 400; text-decoration: none;">
                                                                <a href="mailto:${employeeData.email}" style="color: #353a3d; text-decoration: none; font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 13px; font-weight: 400;">
                                                                    ${employeeData.email}
                                                                </a>
                                                            </strong>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td colspan="3" height="8" style="height: 8px; font-size: 1px; line-height: 1px">&nbsp;</td>
                                                    </tr>
                                                    <tr>
                                                        <td align="center" valign="middle" width="24" height="24" style="width: 24px; height: 24px; line-height: 0; font-size: 1px;">
                                                            <img crossorigin="anonymous" src="${employeeData.websiteIcon}" width="24" height="24" alt="Website" style="display: block; border: 0; outline: none;" />
                                                        </td>
                                                        <td width="12" style="width: 12px; font-size: 1px; line-height: 1px">&nbsp;</td>
                                                        <td valign="middle" class="contact-text" style="font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 13px; color: #353a3d; font-weight: 400;">
                                                            <strong style="color: #353a3d; font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 13px; font-weight: 400; text-decoration: none;">
                                                                <a href="https://${employeeData.website}" target="_blank" style="color: #353a3d; text-decoration: none; font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 13px; font-weight: 400;">
                                                                    ${employeeData.website}
                                                                </a>
                                                            </strong>
                                                        </td>
                                                    </tr>
                                                </table>
                                            </td>
                                        </tr>
                                    </table>
                                </td>
                            </tr>
                            <tr>
                                <td colspan="3" height="12" style="height: 12px; font-size: 1px; line-height: 1px">&nbsp;</td>
                            </tr>
                            <tr>
                                <td colspan="3" width="317" height="1" bgcolor="#DCBB9A" class="full-divider" style="width: 317px; font-size: 1px; line-height: 1.5px; height: 1.5px; background-color: #dcbb9a;"></td>
                            </tr>
                            <tr>
                                <td colspan="3" width="317" align="left" class="tagline-text tagline-wrapper" style="width: 317px; font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 11px; font-weight: 500; color: #686c6e; letter-spacing: 1px; text-transform: uppercase; padding-top: 14px; padding-bottom: 2px; padding-left: 22px; line-height: 1.2; text-align: left;">
                                    ${employeeData.tagline}
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
                <tr>
                    <td style="padding: 0 24px; height: 12px; font-size: 1px; line-height: 1px">&nbsp;</td>
                </tr>
                <tr>
                    <td style="padding: 0 16px 16px 16px">
                        <table cellpadding="0" cellspacing="0" border="0" width="100%" bgcolor="#353A3D" style="width: 100%; background-image: linear-gradient(#353a3d, #353a3d); border-radius: 6px; border-collapse: collapse; background-clip: padding-box; background-color:#353a3d;">
                            <tr>
                                <td align="center" valign="middle" class="footer-cell" style="font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 11px; color: #e1e3e4; padding: 10px 16px; line-height: 1.4; letter-spacing: 0.5px; text-transform: none; font-weight: 400;">
                                    ${employeeData.footerText} &nbsp;&nbsp;<span style="color: #dcbb9a; font-weight: 400">|</span>&nbsp;&nbsp;<strong style="color: #ffffff; font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 11px; font-weight: 400; text-decoration: none;">
                                        <a href="https://instagram.com/${instagramHandle}" target="_blank" style="color: #e1e3e4; text-decoration: none; font-weight: 400;">
                                            ${employeeData.socialHandle}
                                        </a>
                                    </strong>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
            </table>
            <!--[if mso]>
            </td>
            </tr>
            </table>
            <![endif]-->
        </div>
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width: 600px;">
            <tr>
                <td align="center" style="padding: 15px 0px; font-family: 'Inter', Arial, sans-serif;">
                    <p style="font-family: 'Inter', Arial, sans-serif; margin: 0; font-size: 11px; color: #1b3b2b; font-weight: 400; opacity: 0.7;">
                        &copy; ${employeeData.copyright}
                    </p>
                </td>
            </tr>
        </table>
    </center>
</body>
</html>`;
};

export interface TemplatePrestonProps {
  data?: EmployeeData;
  mode?: "card" | "signature";
}

export const TemplatePreston: React.FC<TemplatePrestonProps> = ({ data, mode = "signature" }) => {
  // Default values for Preston & Co template
  const defaultData: EmployeeData = {
    name: "Josh Preston",
    title: "DIRECTOR & BUYERS AGENT",
    signatureName: "Josh Preston", // Default signature text
    officePhone: "0416 968 734",
    email: "josh@prestonandco.com.au",
    website: "prestonandco.com.au",
    logoImage: "https://res.cloudinary.com/dgstbxgwt/image/upload/v1782307236/Logo_Frame_ihib31.png",
    phoneIcon: "https://res.cloudinary.com/df80crgrw/image/upload/v1782294741/Frame_1984078845_qh5qcj.png",
    emailIcon: "https://res.cloudinary.com/df80crgrw/image/upload/v1782294740/Frame_1984078844_ylgqyt.png",
    websiteIcon: "https://res.cloudinary.com/df80crgrw/image/upload/v1782294740/Frame_1984078843_levghf.png",
    tagline: "FROM COUNTRY TO THE COAST.",
    footerText: "Proudly servicing Sunshine Coast & Surrounds",
    socialHandle: "@prestonandco_propertybuyers",
  };

  const employeeData = mergeEmployeeData(defaultData, data);

  if (mode === "card") {
    // Preview card for template selection screen
    return (
      <div className="bg-surface-container p-6 rounded-lg border border-outline-variant flex items-center gap-6 text-left">
        <div className="w-20 h-20 rounded overflow-hidden flex-shrink-0 border-2 border-[#DCBB9A] shadow-sm">
          <img
            className="w-full h-full object-cover"
            alt="Preston & Co Logo"
            src={employeeData.logoImage}
          />
        </div>
        <div className="flex flex-col">
          <span className="font-headline-md text-[#353A3D] text-lg">{employeeData.name}</span>
          <span className="font-label-md text-on-surface-variant uppercase tracking-wider text-[10px]">
            {employeeData.title}
          </span>
          <div className="mt-2 space-y-1">
            <div className="flex items-center gap-2 text-on-surface-variant text-xs">
              <span className="material-symbols-outlined text-[14px]">phone</span>
              <span>{employeeData.officePhone}</span>
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant text-xs">
              <span className="material-symbols-outlined text-[14px]">mail</span>
              <span>{employeeData.email}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // For preview, return ONLY the signature table (no body background)
  const signatureName = employeeData.signatureName || employeeData.name;
  
  const signatureTableHTML = `<style>
@import url('https://fonts.googleapis.com/css2?family=Encode+Sans:wght@400;500;700&family=Roboto:wght@400;500&family=Inter:wght@400;500&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');

/* Charlotte Veronica Script Font */
@font-face {
font-family: 'Charlotte Veronica Script';
src: url('/fonts/CharlotteVeronica-Script.woff2') format('woff2'),
     url('/fonts/CharlotteVeronica-Script.woff') format('woff'),
     url('/fonts/CharlotteVeronica-Script.ttf') format('truetype');
font-weight: normal;
font-style: normal;
font-display: swap;
}

.signature-name-text {
font-family: 'Charlotte Veronica Script', 'Great Vibes', cursive, 'Brush Script MT', cursive;
font-size: 48px;
color: #353a3d;
line-height: 1.2;
font-weight: normal;
letter-spacing: 0;
text-transform: none;
padding: 0;
margin: 0;
display: block;
white-space: nowrap;
}

/* Reset and client-specific overrides */
* {
-ms-text-size-adjust: 100%;
-webkit-text-size-adjust: 100%;
}
table,
td {
border-collapse: collapse;
mso-table-lspace: 0pt !important;
mso-table-rspace: 0pt !important;
}
img {
-ms-interpolation-mode: bicubic;
}
img {
border: 0;
height: auto;
line-height: 100%;
outline: none;
text-decoration: none;
-ms-interpolation-mode: bicubic;
display: block;
}
a {
text-decoration: none;
}
a[x-apple-data-detectors] {
color: inherit !important;
text-decoration: none !important;
font-size: inherit !important;
font-family: inherit !important;
font-weight: inherit !important;
line-height: inherit !important;
}
.content {
max-width: 600px;
background-color: #ffffff;
margin: 0 auto;
overflow: hidden;
}
.gmail-fix {
display: none !important;
max-height: 0px;
overflow: hidden;
}
.container {
width: 100%;
table-layout: fixed;
background-color: #f6f3ec;
padding: 0;
margin: 0;
}
/* --- Mobile responsive: stack layout, scale sizes --- */
@media only screen and (max-width: 480px) {
.signature-wrapper {
width: 100% !important;
max-width: 100% !important;
padding: 8px 10px !important;
}
.logo-card-cell {
width: 100% !important;
height: auto !important;
display: block !important;
padding: 16px 20px !important;
border-radius: 8px 8px 0 0 !important;
box-sizing: border-box;
background-color: #353A3D !important;
}
.logo-title {
font-size: 18px !important;
letter-spacing: 2px !important;
white-space: normal !important;
}
.logo-subtitle {
font-size: 9px !important;
letter-spacing: 3px !important;
white-space: normal !important;
}
.spacer-cell,
.divider-cell {
display: none !important;
width: 0 !important;
height: 0 !important;
font-size: 0 !important;
line-height: 0 !important;
padding: 0 !important;
}
.content-cell {
width: 100% !important;
padding: 12px 16px 8px 16px !important;
display: block !important;
box-sizing: border-box;
}
.role-text {
font-size: 10px !important;
letter-spacing: 2px !important;
white-space: normal !important;
padding-top: 6px !important;
}
.contact-text {
font-size: 13px !important;
}
.tagline-text {
font-size: 10px !important;
letter-spacing: 2px !important;
padding: 10px 0 2px 0 !important;
text-align: center !important;
width: 100% !important;
padding-left: 0 !important;
}
.footer-cell {
font-size: 9px !important;
padding: 8px 12px !important;
text-align: center !important;
}
.full-divider {
width: 100% !important;
display: block !important;
}
.name-image {
width: 180px !important;
height: auto !important;
}
/* Mobile signature text size */
@media only screen and (max-width: 480px) {
span[style*="font-family: 'Brush Script MT'"] {
font-size: 36px !important;
}
}
.tagline-wrapper {
text-align: center !important;
}
}
</style>
<!--[if mso]>
<noscript>
<xml>
<o:OfficeDocumentSettings>
<o:PixelsPerInch>96</o:PixelsPerInch>
</o:OfficeDocumentSettings>
</xml>
</noscript>
<style>
table, td { mso-table-lspace: 0pt !important; mso-table-rspace: 0pt !important; }
body, .cta-strong { mso-line-height-rule: exactly; }
.mso-hide { mso-hide: all !important; }
</style>
<![endif]-->
<center class="container"
style="width: 100%; table-layout: fixed; background-color: #ffff; padding-top: 30px; padding-bottom: 10px;">
<div style="max-width: 600px; margin: 0 auto; width: 100%; border-radius: 16px; overflow: hidden;"
class="email-container">
<!--[if mso]>
<table role="presentation" width="600" border="0" cellspacing="0" cellpadding="0" align="center" style="width:600px; border-radius: 16px;">
<tr>
<td style="border-radius: 16px; overflow: hidden;">
<![endif]-->
<table class="content" cellpadding="0" cellspacing="0"
style="max-width: 600px; background-color: #F6F5F4; margin: 0 auto; width: 100%; border-collapse: collapse;">
<tr>
<td style="padding: 16px 20px 4px 20px">
<table cellpadding="0" cellspacing="0" border="0" width="100%"
style="width: 100%; border-collapse: collapse">
<tr>
<td rowspan="4" align="center" valign="middle" width="220" height="220"
class="logo-card-cell" bgcolor="#353A3D"
style="width: 220px; height: 220px; background-color: #353a3d; background-image: linear-gradient(#353a3d, #353a3d); border-radius: 8px; padding: 3px; box-sizing: border-box;">
<img mc:edit="header_banner"
crossorigin="anonymous"
src="${employeeData.logoImage}"
width="220"
style="display: block; width: 220px; max-width: 220px; height: auto; border-radius: 6px;"
alt="Preston & Co Logo" border="0">
</td>
<td rowspan="4" width="16" class="spacer-cell"
style="width: 16px; font-size: 1px; line-height: 1px">&nbsp;</td>
<td valign="top" width="2" class="divider-cell" style="width: 1.5px; padding-top: 2px">
<table cellpadding="0" cellspacing="0" border="0" width="2"
style="width: 1.5px; height: 205px">
<tr>
<td height="205" bgcolor="#DCBB9A"
style="font-size: 1px; line-height: 1px; height: 205px; background-color: #dcbb9a;">
&nbsp;</td>
</tr>
</table>
</td>
<td width="16" class="spacer-cell"
style="width: 16px; font-size: 1px; line-height: 1px">&nbsp;</td>
<td valign="top" width="299" class="content-cell"
style="width: 299px; padding-top: 4px; box-sizing: border-box">
<table cellpadding="0" cellspacing="0" border="0" width="100%" style="width: 100%">
<tr>
<td style="padding: 0; margin: 0">
<div class="signature-name-text" style="font-family: 'Charlotte Veronica Script', 'Great Vibes', cursive, 'Brush Script MT', cursive; font-size: 48px; color: #353a3d; line-height: 1.2; font-weight: normal; letter-spacing: 0; padding: 0; margin: 0; white-space: nowrap;">
${signatureName}
</div>
</td>
</tr>
<tr>
<td class="role-text"
style="font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 13px; font-weight: 500; color: #353a3d; letter-spacing: 2px; text-transform: uppercase; padding-bottom: 0; line-height: 1.2; white-space: nowrap; padding-top: 6px;">
${employeeData.title}
</td>
</tr>
<tr>
<td style="padding-top: 10px; padding-bottom: 12px">
<table cellpadding="0" cellspacing="0" border="0" width="60"
style="width: 60px">
<tr>
<td height="1" bgcolor="#DCBB9A"
style="font-size: 1px; line-height: 1.5px; height: 1.5px; background-color: #dcbb9a;">
</td>
</tr>
</table>
</td>
</tr>
<tr>
<td style="padding-bottom: 6px">
<table cellpadding="0" cellspacing="0" border="0"
style="border-collapse: collapse">
<tr>
<td align="center" valign="middle" width="24" height="24"
style="width: 24px; height: 24px; line-height: 0; font-size: 1px;">
<img crossorigin="anonymous" src="${employeeData.phoneIcon}"
width="24" height="24" alt="Phone"
style="display: block; border: 0; outline: none;" />
</td>
<td width="12"
style="width: 12px; font-size: 1px; line-height: 1px">&nbsp;</td>
<td valign="middle" class="contact-text"
style="font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 13px; color: #353a3d; font-weight: 400;">
<strong
style="color: #353a3d; font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 13px; font-weight: 400; text-decoration: none;">
<a href="tel:${employeeData.officePhone.replace(/\s/g, '')}"
style="color: #353a3d; text-decoration: none; font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 13px; font-weight: 400;">
${employeeData.officePhone}
</a>
</strong>
</td>
</tr>
<tr>
<td colspan="3" height="8"
style="height: 8px; font-size: 1px; line-height: 1px">&nbsp;</td>
</tr>
<tr>
<td align="center" valign="middle" width="24" height="24"
style="width: 24px; height: 24px; line-height: 0; font-size: 1px;">
<img crossorigin="anonymous" src="${employeeData.emailIcon}"
width="24" height="24" alt="Email"
style="display: block; border: 0; outline: none;" />
</td>
<td width="12"
style="width: 12px; font-size: 1px; line-height: 1px">&nbsp;</td>
<td valign="middle" class="contact-text"
style="font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 13px; color: #353a3d; font-weight: 400;">
<strong
style="color: #353a3d; font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 13px; font-weight: 400; text-decoration: none;">
<a href="mailto:${employeeData.email}"
style="color: #353a3d; text-decoration: none; font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 13px; font-weight: 400;">
${employeeData.email}
</a>
</strong>
</td>
</tr>
<tr>
<td colspan="3" height="8"
style="height: 8px; font-size: 1px; line-height: 1px">&nbsp;</td>
</tr>
<tr>
<td align="center" valign="middle" width="24" height="24"
style="width: 24px; height: 24px; line-height: 0; font-size: 1px;">
<img crossorigin="anonymous" src="${employeeData.websiteIcon}"
width="24" height="24" alt="Website"
style="display: block; border: 0; outline: none;" />
</td>
<td width="12"
style="width: 12px; font-size: 1px; line-height: 1px">&nbsp;</td>
<td valign="middle" class="contact-text"
style="font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 13px; color: #353a3d; font-weight: 400;">
<strong
style="color: #353a3d; font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 13px; font-weight: 400; text-decoration: none;">
<a href="https://${employeeData.website}" target="_blank"
style="color: #353a3d; text-decoration: none; font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 13px; font-weight: 400;">
${employeeData.website}
</a>
</strong>
</td>
</tr>
</table>
</td>
</tr>
</table>
</td>
</tr>
<tr>
<td colspan="3" height="12" style="height: 12px; font-size: 1px; line-height: 1px">&nbsp;</td>
</tr>
<tr>
<td colspan="3" width="317" height="1" bgcolor="#DCBB9A" class="full-divider"
style="width: 317px; font-size: 1px; line-height: 1.5px; height: 1.5px; background-color: #dcbb9a;">
</td>
</tr>
<tr>
<td colspan="3" width="317" align="left" class="tagline-text tagline-wrapper"
style="width: 317px; font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 11px; font-weight: 500; color: #686c6e; letter-spacing: 1px; text-transform: uppercase; padding-top: 14px; padding-bottom: 2px; padding-left: 22px; line-height: 1.2; text-align: left;">
${employeeData.tagline}
</td>
</tr>
</table>
</td>
</tr>
<tr>
<td style="padding: 0 24px; height: 12px; font-size: 1px; line-height: 1px">&nbsp;</td>
</tr>
<tr>
<td style="padding: 0 16px 16px 16px">
<table cellpadding="0" cellspacing="0" border="0" width="100%" bgcolor="#353A3D"
style="width: 100%; background-image: linear-gradient(#353a3d, #353a3d); border-radius: 6px; border-collapse: collapse; background-clip: padding-box; background-color:#353a3d;">
<tr>
<td align="center" valign="middle" class="footer-cell"
style="font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 11px; color: #e1e3e4; padding: 10px 16px; line-height: 1.4; letter-spacing: 0.5px; text-transform: none; font-weight: 400;">
${employeeData.footerText} &nbsp;&nbsp;<span
style="color: #dcbb9a; font-weight: 400">|</span>&nbsp;&nbsp;<strong
style="color: #ffffff; font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 11px; font-weight: 400; text-decoration: none;">
<a href="https://instagram.com/${employeeData.socialHandle?.replace('@', '')}" target="_blank"
style="color: #e1e3e4; text-decoration: none; font-weight: 400;">
${employeeData.socialHandle}
</a>
</strong>
</td>
</tr>
</table>
</td>
</tr>
</table>
<!--[if mso]>
</td>
</tr>
</table>
<![endif]-->
</div>
<table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width: 600px;">
<tr>
<td align="center" style="padding: 15px 0px; font-family: 'Inter', Arial, sans-serif;">
<p
style="font-family: 'Inter', Arial, sans-serif; margin: 0; font-size: 11px; color: #1b3b2b; font-weight: 400; opacity: 0.7;">
&copy; ${employeeData.copyright}
</p>
</td>
</tr>
</table>
</center>`;

  return (
    <div dangerouslySetInnerHTML={{ __html: signatureTableHTML }} />
  );
};
