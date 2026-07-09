import React from "react";
import { EmployeeData } from "@/types/employee";
import { mergeEmployeeData } from "@/utils/mergeData";

export interface TemplateFoxProps {
  data?: EmployeeData;
  mode?: "card" | "signature";
}

// Helper function to generate FULL HTML for download
export const generateFoxFullHTML = (data?: EmployeeData): string => {
  const defaultData: EmployeeData = {
    name: "Victoria Blankenship",
    title: "OPERATIONS ASSISTANT",
    officePhone: "(512) 327-1000",
    officePhoneExt: "129",
    email: "victoria@thefoxalliance.com",
    website: "thefoxalliance.com",
    headshot: "https://res.cloudinary.com/df80crgrw/image/upload/c_fill,g_face,h_130,r_max,w_130/v1783402608/profile_isa1bu.png",
    badgeOverlay: "https://res.cloudinary.com/df80crgrw/image/upload/v1783404514/cropped_circle_image_uhors1.png",
    badge: "https://res.cloudinary.com/df80crgrw/image/upload/v1783401666/Screenshot_2026-07-07_101537_dwwgg1.png",
    logoImage: "https://res.cloudinary.com/df80crgrw/image/upload/v1783403934/fox_aqmli0.png",
    socialLinks: [
      {
        platform: "Instagram",
        iconUrl: "https://res.cloudinary.com/df80crgrw/image/upload/v1783402544/instagram_ib69u0.png",
        profileUrl: "#",
      },
      {
        platform: "Facebook",
        iconUrl: "https://res.cloudinary.com/df80crgrw/image/upload/v1783402543/communication_uhfex5.png",
        profileUrl: "#",
      },
      {
        platform: "YouTube",
        iconUrl: "https://res.cloudinary.com/df80crgrw/image/upload/v1783402543/video_nghjk5.png",
        profileUrl: "#",
      },
      {
        platform: "LinkedIn",
        iconUrl: "https://res.cloudinary.com/df80crgrw/image/upload/v1783402543/linkedin_tczug1.png",
        profileUrl: "#",
      },
    ],
  };

  const employeeData = mergeEmployeeData(defaultData, data);

  // Build social icons HTML dynamically
  const socialIconsHTML = (employeeData.socialLinks || [])
    .map((social, index) => `
      ${index > 0 ? '<td width="8" style="width: 8px; font-size: 1px; line-height: 1px;">&nbsp;</td>' : ''}
      <td align="center" valign="middle" width="24" height="24" class="social-icon-cell" style="width: 24px; height: 24px; line-height: 0;">
        <a href="${social.profileUrl}" target="_blank" style="display: block; text-decoration: none; line-height: 0;">
          <img class="social-icon-img" crossorigin="anonymous" src="${social.iconUrl}" width="24" height="24" style="display: block; margin: 0 auto; width: 24px; height: 24px; border: 0;" alt="${social.platform}" />
        </a>
      </td>
    `).join("");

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
    <title>Fox Alliance - Email Signature</title>

    <style>
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;700&display=swap');
        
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
            background-color: #f6f3ec;
            font-family: 'Montserrat', Arial, sans-serif !important;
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

        .container {
            width: 100%;
            table-layout: fixed;
            background-color: #f6f3ec;
            padding: 0;
            margin: 0;
        }

        /* Mobile responsive styles */
        @media only screen and (max-width: 480px) {
            .signature-wrapper {padding: 10px 5px !important;}
            .profile-cell {width: 120px !important;}
            .profile-img-td {height: 100px !important;padding-bottom: 8px !important;}
            .profile-bg-table {width: 100px !important;height: 100px !important;background-size: 100px 100px !important;}
            .profile-bg-top-td {height: 60px !important;}
            .profile-bg-left-td {width: 60px !important;height: 40px !important;}
            .profile-bg-right-td {width: 40px !important;height: 40px !important;}
            .badge-overlap-img {width: 40px !important;height: 40px !important;}
            .employee-name {font-size: 10.5px !important;text-align: center !important;}
            .employee-title {font-size: 7px !important;letter-spacing: 1px !important;text-align: center !important;}
            .profile-name-spacer {height: 10px !important;}
            .spacer-cell-1 {width: 15px !important;}
            .divider-cell {width: 2px !important;}
            .divider-line {width: 2px !important;height: 180px !important;}
            .divider-line-td {height: 180px !important;}
            .spacer-cell-2 {width: 15px !important;}
            .right-side-cell {width: 248px !important;}
            .contact-details-cell {width: 160px !important;}
            .contact-line {font-size: 10.5px !important;line-height: 15px !important;letter-spacing: -0.3px !important;white-space: nowrap !important;}
            .logo-spacer-row {display: none !important;}
            .social-icon-cell {width: 18px !important;height: 18px !important;}
            .social-icon-img {width: 18px !important;height: 18px !important;}
            .logo-cell {width: 248px !important;}
            .logo-image {width: 190px !important;margin-top: 5px !important;margin-left: 0 !important;margin-right: auto !important;display: block !important;}
            .spacer-cell-3 {width: 18px !important;}
            .badge-cell {width: 70px !important;}
            .badge-image {width: 70px !important;height: 70px !important;}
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
        body { mso-line-height-rule: exactly; }
        .mso-hide { mso-hide: all !important; }
    </style>
    <![endif]-->
</head>

<body style="margin: 0; padding: 0; background-color: #f6f3ec; font-family: 'Montserrat', Arial, sans-serif;">
    <div class="mso-hide" style="font-family: 'Montserrat', Arial, sans-serif; display: none; max-height: 0px; overflow: hidden; mso-hide: all !important;">
        Email Signature for ${employeeData.name}, ${employeeData.title} at Fox Alliance. Contact: ${employeeData.officePhone}${employeeData.officePhoneExt ? ` ext. ${employeeData.officePhoneExt}` : ""} | Email: ${employeeData.email}
    </div>

    <center class="container" style="width: 100%; table-layout: fixed; background-color: #f6f3ec; padding-top: 30px; padding-bottom: 30px;">
        <div style="max-width: 600px; margin: 0 auto; width: 100%;" class="email-container">
            <!--[if mso]>
            <table role="presentation" width="600" border="0" cellspacing="0" cellpadding="0" align="center" style="width:600px;">
            <tr>
            <td>
            <![endif]-->
            <table class="content" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; background-color: #ffffff; margin: 0 auto; width: 100%; border-collapse: collapse;">
                <tr>
                    <td class="signature-wrapper" style="padding: 15px 15px;">
                        <table cellpadding="0" cellspacing="0" border="0" width="100%" style="width: 100%; border-collapse: collapse;">
                            <tr>
                                <td valign="top" width="160" class="profile-cell" style="width: 160px; text-align: center;">
                                    <table cellpadding="0" cellspacing="0" border="0" width="100%" style="width: 100%;">
                                        <tr>
                                            <td class="profile-img-td" align="center" valign="top" height="130" style="height: 130px; padding-bottom: 12px;">
                                                <!--[if gte mso 9]>
                                                <v:group xmlns:v="urn:schemas-microsoft-com:vml" coordsize="130 130" style="width:130px;height:130px;position:relative;display:inline-block;">
                                                    <v:oval style="width:130px;height:130px;top:0;left:0;" stroked="false">
                                                        <v:fill src="${employeeData.headshot}" type="frame" />
                                                    </v:oval>
                                                    <v:image src="${employeeData.badgeOverlay}" style="width:52px;height:52px;top:78px;left:78px;" />
                                                </v:group>
                                                <![endif]-->
                                                <!--[if !mso]><!-->
                                                <table class="profile-bg-table" cellpadding="0" cellspacing="0" border="0" width="130" height="130" background="${employeeData.headshot}" style="width: 130px; height: 130px; background-image: url('${employeeData.headshot}'); background-size: 130px 130px; background-repeat: no-repeat; margin: 0 auto;">
                                                    <tr class="profile-bg-top-row">
                                                        <td class="profile-bg-top-td" height="78" colspan="2" style="height: 78px; font-size: 1px; line-height: 1px; padding: 0;">&nbsp;</td>
                                                    </tr>
                                                    <tr class="profile-bg-bottom-row">
                                                        <td class="profile-bg-left-td" width="78" height="52" style="width: 78px; height: 52px; font-size: 1px; line-height: 1px; padding: 0;">&nbsp;</td>
                                                        <td class="profile-bg-right-td" width="52" height="52" valign="bottom" align="right" style="width: 52px; height: 52px; padding: 0;">
                                                            <img class="badge-overlap-img" crossorigin="anonymous" src="${employeeData.badgeOverlay}" width="52" height="52" style="display: block; width: 52px; height: 52px; border: 0;" alt="Inc 5000" />
                                                        </td>
                                                    </tr>
                                                </table>
                                                <!--<![endif]-->
                                            </td>
                                        </tr>
                                        <tr>
                                            <td class="profile-name-spacer" height="20" style="height: 20px; font-size: 1px; line-height: 1px; padding: 0;">&nbsp;</td>
                                        </tr>
                                        <tr>
                                            <td class="employee-name" align="center" style="font-family: Georgia, serif; font-size: 16px; font-weight: bold; color: #1B365D; line-height: 1.3; padding-bottom: 4px; text-align: center; white-space: nowrap;">
                                                ${employeeData.name}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td class="employee-title" align="center" style="font-family: 'Montserrat', Arial, sans-serif; font-size: 9px; font-weight: bold; color: #333333; letter-spacing: 2px; text-transform: uppercase; line-height: 1.2; text-align: center; white-space: nowrap;">
                                                ${employeeData.title}
                                            </td>
                                        </tr>
                                    </table>
                                </td>
                                <td width="15" class="spacer-cell-1 spacer-cell" style="width: 15px; min-width: 15px; font-size: 1px; line-height: 1px;">&nbsp;</td>
                                <td valign="top" width="3" class="divider-cell" style="width: 3px; padding: 0;">
                                    <table class="divider-line" cellpadding="0" cellspacing="0" border="0" width="3" style="width: 3px; height: 240px;">
                                        <tr>
                                            <td class="divider-line-td" height="240" bgcolor="#D86F39" style="font-size: 1px; line-height: 1px; height: 240px; background-color: #D86F39;">&nbsp;</td>
                                        </tr>
                                    </table>
                                </td>
                                <td width="22" class="spacer-cell-2 spacer-cell" style="width: 22px; min-width: 22px; font-size: 1px; line-height: 1px;">&nbsp;</td>
                                <td valign="top" width="400" class="right-side-cell" style="width: 400px; padding: 0;">
                                    <table cellpadding="0" cellspacing="0" border="0" width="100%" style="width: 100%;">
                                        <tr>
                                            <td valign="top" style="padding: 0;">
                                                <table cellpadding="0" cellspacing="0" border="0" width="100%" style="width: 100%;">
                                                    <tr>
                                                        <td valign="top" width="255" class="contact-details-cell" style="width: 255px; padding: 0;">
                                                            <table cellpadding="0" cellspacing="0" border="0" width="100%" style="width: 100%;">
                                                                <tr>
                                                                    <td class="contact-line" style="font-family: 'Montserrat', Arial, sans-serif; font-size: 14px; color: #333333; line-height: 22px; padding-bottom: 4px; text-align: left; white-space: nowrap;">
                                                                        <span style="font-family: Georgia, serif; font-weight: bold; color: #1B365D; font-size: 15px;">O:</span>&nbsp;&nbsp;<a href="tel:${employeeData.officePhone.replace(/\D/g, '')}${employeeData.officePhoneExt ? `;ext=${employeeData.officePhoneExt}` : ""}" style="color: #333333; text-decoration: none; white-space: nowrap;">${employeeData.officePhone}${employeeData.officePhoneExt ? ` ext. ${employeeData.officePhoneExt}` : ""}</a>
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td class="contact-line" style="font-family: 'Montserrat', Arial, sans-serif; font-size: 14px; color: #333333; line-height: 22px; padding-bottom: 4px; text-align: left; white-space: nowrap;">
                                                                        <span style="font-family: Georgia, serif; font-weight: bold; color: #1B365D; font-size: 15px;">E:</span>&nbsp;&nbsp;<a href="mailto:${employeeData.email}" style="color: #333333; text-decoration: none; white-space: nowrap;">${employeeData.email}</a>
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td class="contact-line" style="font-family: 'Montserrat', Arial, sans-serif; font-size: 14px; color: #333333; line-height: 22px; padding-bottom: 12px; text-align: left; white-space: nowrap;">
                                                                        <span style="font-family: Georgia, serif; font-weight: bold; color: #1B365D; font-size: 15px;">W:</span>&nbsp;&nbsp;<a href="https://${employeeData.website}" target="_blank" style="color: #333333; text-decoration: none; white-space: nowrap;">${employeeData.website}</a>
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td align="left" style="padding-bottom: 0px;">
                                                                        <table class="social-table" cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse;">
                                                                            <tr>
                                                                                ${socialIconsHTML}
                                                                            </tr>
                                                                        </table>
                                                                    </td>
                                                                </tr>
                                                             </table>
                                                        </td>
                                                        <td width="15" class="spacer-cell-3 spacer-cell" style="width: 15px; min-width: 15px; font-size: 1px; line-height: 1px;">&nbsp;</td>
                                                        <td valign="top" width="100" class="badge-cell" style="width: 100px; text-align: right; padding: 0;">
                                                            <img class="badge-image" crossorigin="anonymous" src="${employeeData.badge}" width="100" height="100" style="display: block; width: 100px; height: 100px; border: 0;" alt="Forbes Badge" />
                                                        </td>
                                                    </tr>
                                                </table>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td class="logo-spacer-row" height="20" style="height: 20px; font-size: 1px; line-height: 1px;">&nbsp;</td>
                                        </tr>
                                        <tr>
                                            <td class="logo-cell" align="left" style="padding: 0;">
                                                <img class="logo-image" crossorigin="anonymous" src="${employeeData.logoImage}" width="320" style="display: block; width: 320px; height: auto; border: 0; margin-top: 20px;" alt="Fox Alliance Logo" />
                                            </td>
                                        </tr>
                                    </table>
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
    </center>
</body>
</html>`;
};

export const TemplateFox: React.FC<TemplateFoxProps> = ({ data, mode = "signature" }) => {
  const defaultData: EmployeeData = {
    name: "Victoria Blankenship",
    title: "OPERATIONS ASSISTANT",
    officePhone: "(512) 327-1000",
    officePhoneExt: "129",
    email: "victoria@thefoxalliance.com",
    website: "thefoxalliance.com",
    headshot: "https://res.cloudinary.com/df80crgrw/image/upload/c_fill,g_face,h_130,r_max,w_130/v1783402608/profile_isa1bu.png",
    badgeOverlay: "https://res.cloudinary.com/df80crgrw/image/upload/v1783404514/cropped_circle_image_uhors1.png",
    badge: "https://res.cloudinary.com/df80crgrw/image/upload/v1783401666/Screenshot_2026-07-07_101537_dwwgg1.png",
    logoImage: "https://res.cloudinary.com/df80crgrw/image/upload/v1783403934/fox_aqmli0.png",
    socialLinks: [
      {
        platform: "Instagram",
        iconUrl: "https://res.cloudinary.com/df80crgrw/image/upload/v1783402544/instagram_ib69u0.png",
        profileUrl: "#",
      },
      {
        platform: "Facebook",
        iconUrl: "https://res.cloudinary.com/df80crgrw/image/upload/v1783402543/communication_uhfex5.png",
        profileUrl: "#",
      },
      {
        platform: "YouTube",
        iconUrl: "https://res.cloudinary.com/df80crgrw/image/upload/v1783402543/video_nghjk5.png",
        profileUrl: "#",
      },
      {
        platform: "LinkedIn",
        iconUrl: "https://res.cloudinary.com/df80crgrw/image/upload/v1783402543/linkedin_tczug1.png",
        profileUrl: "#",
      },
    ],
  };

  const employeeData = mergeEmployeeData(defaultData, data);

  if (mode === "card") {
    return (
      <div className="bg-surface-container p-6 rounded-lg border border-outline-variant text-left">
        <div className="flex gap-4 mb-4">
          <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-2 border-[#D86F39]">
            <img className="w-full h-full object-cover" alt="Employee headshot" src={employeeData.headshot} />
          </div>
          <div className="flex flex-col justify-center text-left">
            <span className="font-bold text-on-surface text-base">{employeeData.name}</span>
            <span className="font-body-md text-on-surface-variant text-sm">{employeeData.title}</span>
          </div>
        </div>
        <div className="border-t border-outline-variant pt-3 flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-1 text-on-surface-variant text-xs">
            <span className="material-symbols-outlined text-[14px]">phone</span>
            <span>{employeeData.officePhone}</span>
          </div>
          <div className="flex items-center gap-1 text-on-surface-variant text-xs">
            <span className="material-symbols-outlined text-[14px]">mail</span>
            <span>{employeeData.email}</span>
          </div>
        </div>
      </div>
    );
  }

  const socialIconsHTML = (employeeData.socialLinks || [])
    .map((social, index) => `
      ${index > 0 ? '<td width="8" style="width: 8px; font-size: 1px; line-height: 1px;">&nbsp;</td>' : ''}
      <td align="center" valign="middle" width="24" height="24" class="social-icon-cell" style="width: 24px; height: 24px; line-height: 0;">
        <a href="${social.profileUrl}" target="_blank" style="display: block; text-decoration: none; line-height: 0;">
          <img class="social-icon-img" crossorigin="anonymous" src="${social.iconUrl}" width="24" height="24" style="display: block; margin: 0 auto; width: 24px; height: 24px; border: 0;" alt="${social.platform}" />
        </a>
      </td>
    `).join("");

  // For preview, return ONLY the signature table (no body background)
  const signatureTableHTML = `<style>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;700&display=swap');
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
border: 0;
height: auto;
line-height: 100%;
outline: none;
text-decoration: none;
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
.container {
width: 100%;
table-layout: fixed;
background-color: #f6f3ec;
padding: 0;
margin: 0;
}
@media only screen and (max-width: 480px) {
.signature-wrapper {padding: 10px 5px !important;}
.profile-cell {width: 120px !important;}
.profile-img-td {height: 100px !important;padding-bottom: 8px !important;}
.profile-bg-table {width: 100px !important;height: 100px !important;background-size: 100px 100px !important;}
.profile-bg-top-td {height: 60px !important;}
.profile-bg-left-td {width: 60px !important;height: 40px !important;}
.profile-bg-right-td {width: 40px !important;height: 40px !important;}
.badge-overlap-img {width: 40px !important;height: 40px !important;}
.employee-name {font-size: 10.5px !important;text-align: center !important;}
.employee-title {font-size: 7px !important;letter-spacing: 1px !important;text-align: center !important;}
.profile-name-spacer {height: 10px !important;}
.spacer-cell-1 {width: 15px !important;}
.divider-cell {width: 2px !important;}
.divider-line {width: 2px !important;height: 180px !important;}
.divider-line-td {height: 180px !important;}
.spacer-cell-2 {width: 15px !important;}
.right-side-cell {width: 248px !important;}
.contact-details-cell {width: 160px !important;}
.contact-line {font-size: 10.5px !important;line-height: 15px !important;letter-spacing: -0.3px !important;white-space: nowrap !important;}
.logo-spacer-row {display: none !important;}
.social-icon-cell {width: 18px !important;height: 18px !important;}
.social-icon-img {width: 18px !important;height: 18px !important;}
.logo-cell {width: 248px !important;}
.logo-image {width: 190px !important;margin-top: 5px !important;margin-left: 0 !important;margin-right: auto !important;display: block !important;}
.spacer-cell-3 {width: 18px !important;}
.badge-cell {width: 70px !important;}
.badge-image {width: 70px !important;height: 70px !important;}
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
body { mso-line-height-rule: exactly; }
.mso-hide { mso-hide: all !important; }
</style>
<![endif]-->
<center class="container" style="width: 100%; table-layout: fixed; background-color: #f6f3ec; padding-top: 30px; padding-bottom: 30px;">
<div style="max-width: 600px; margin: 0 auto; width: 100%;" class="email-container">
<!--[if mso]>
<table role="presentation" width="600" border="0" cellspacing="0" cellpadding="0" align="center" style="width:600px;">
<tr>
<td>
<![endif]-->
<table class="content" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; background-color: #ffffff; margin: 0 auto; width: 100%; border-collapse: collapse;">
<tr>
<td class="signature-wrapper" style="padding: 15px 15px;">
<table cellpadding="0" cellspacing="0" border="0" width="100%" style="width: 100%; border-collapse: collapse;">
<tr>
<td valign="top" width="160" class="profile-cell" style="width: 160px; text-align: center;">
<table cellpadding="0" cellspacing="0" border="0" width="100%" style="width: 100%;">
<tr>
<td class="profile-img-td" align="center" valign="top" height="130" style="height: 130px; padding-bottom: 12px;">
<!--[if gte mso 9]>
<v:group xmlns:v="urn:schemas-microsoft-com:vml" coordsize="130 130" style="width:130px;height:130px;position:relative;display:inline-block;">
<v:oval style="width:130px;height:130px;top:0;left:0;" stroked="false">
<v:fill src="${employeeData.headshot}" type="frame" />
</v:oval>
<v:image src="${employeeData.badgeOverlay}" style="width:52px;height:52px;top:78px;left:78px;" />
</v:group>
<![endif]-->
<!--[if !mso]><!-->
<table class="profile-bg-table" cellpadding="0" cellspacing="0" border="0" width="130" height="130" background="${employeeData.headshot}" style="width: 130px; height: 130px; background-image: url('${employeeData.headshot}'); background-size: 130px 130px; background-repeat: no-repeat; margin: 0 auto;">
<tr class="profile-bg-top-row">
<td class="profile-bg-top-td" height="78" colspan="2" style="height: 78px; font-size: 1px; line-height: 1px; padding: 0;">&nbsp;</td>
</tr>
<tr class="profile-bg-bottom-row">
<td class="profile-bg-left-td" width="78" height="52" style="width: 78px; height: 52px; font-size: 1px; line-height: 1px; padding: 0;">&nbsp;</td>
<td class="profile-bg-right-td" width="52" height="52" valign="bottom" align="right" style="width: 52px; height: 52px; padding: 0;">
<img class="badge-overlap-img" crossorigin="anonymous" src="${employeeData.badgeOverlay}" width="52" height="52" style="display: block; width: 52px; height: 52px; border: 0;" alt="Inc 5000" />
</td>
</tr>
</table>
<!--<![endif]-->
</td>
</tr>
<tr>
<td class="profile-name-spacer" height="20" style="height: 20px; font-size: 1px; line-height: 1px; padding: 0;">&nbsp;</td>
</tr>
<tr>
<td class="employee-name" align="center" style="font-family: Georgia, serif; font-size: 16px; font-weight: bold; color: #1B365D; line-height: 1.3; padding-bottom: 4px; text-align: center; white-space: nowrap;">
${employeeData.name}
</td>
</tr>
<tr>
<td class="employee-title" align="center" style="font-family: 'Montserrat', Arial, sans-serif; font-size: 9px; font-weight: bold; color: #333333; letter-spacing: 2px; text-transform: uppercase; line-height: 1.2; text-align: center; white-space: nowrap;">
${employeeData.title}
</td>
</tr>
</table>
</td>
<td width="15" class="spacer-cell-1 spacer-cell" style="width: 15px; min-width: 15px; font-size: 1px; line-height: 1px;">&nbsp;</td>
<td valign="top" width="3" class="divider-cell" style="width: 3px; padding: 0;">
<table class="divider-line" cellpadding="0" cellspacing="0" border="0" width="3" style="width: 3px; height: 240px;">
<tr>
<td class="divider-line-td" height="240" bgcolor="#D86F39" style="font-size: 1px; line-height: 1px; height: 240px; background-color: #D86F39;">&nbsp;</td>
</tr>
</table>
</td>
<td width="22" class="spacer-cell-2 spacer-cell" style="width: 22px; min-width: 22px; font-size: 1px; line-height: 1px;">&nbsp;</td>
<td valign="top" width="400" class="right-side-cell" style="width: 400px; padding: 0;">
<table cellpadding="0" cellspacing="0" border="0" width="100%" style="width: 100%;">
<tr>
<td valign="top" style="padding: 0;">
<table cellpadding="0" cellspacing="0" border="0" width="100%" style="width: 100%;">
<tr>
<td valign="top" width="255" class="contact-details-cell" style="width: 255px; padding: 0;">
<table cellpadding="0" cellspacing="0" border="0" width="100%" style="width: 100%;">
<tr>
<td class="contact-line" style="font-family: 'Montserrat', Arial, sans-serif; font-size: 14px; color: #333333; line-height: 22px; padding-bottom: 4px; text-align: left; white-space: nowrap;">
<span style="font-family: Georgia, serif; font-weight: bold; color: #1B365D; font-size: 15px;">O:</span>&nbsp;&nbsp;<a href="tel:${employeeData.officePhone.replace(/\D/g, '')}${employeeData.officePhoneExt ? `;ext=${employeeData.officePhoneExt}` : ""}" style="color: #333333; text-decoration: none; white-space: nowrap;">${employeeData.officePhone}${employeeData.officePhoneExt ? ` ext. ${employeeData.officePhoneExt}` : ""}</a>
</td>
</tr>
<tr>
<td class="contact-line" style="font-family: 'Montserrat', Arial, sans-serif; font-size: 14px; color: #333333; line-height: 22px; padding-bottom: 4px; text-align: left; white-space: nowrap;">
<span style="font-family: Georgia, serif; font-weight: bold; color: #1B365D; font-size: 15px;">E:</span>&nbsp;&nbsp;<a href="mailto:${employeeData.email}" style="color: #333333; text-decoration: none; white-space: nowrap;">${employeeData.email}</a>
</td>
</tr>
<tr>
<td class="contact-line" style="font-family: 'Montserrat', Arial, sans-serif; font-size: 14px; color: #333333; line-height: 22px; padding-bottom: 12px; text-align: left; white-space: nowrap;">
<span style="font-family: Georgia, serif; font-weight: bold; color: #1B365D; font-size: 15px;">W:</span>&nbsp;&nbsp;<a href="https://${employeeData.website}" target="_blank" style="color: #333333; text-decoration: none; white-space: nowrap;">${employeeData.website}</a>
</td>
</tr>
<tr>
<td align="left" style="padding-bottom: 0px;">
<table class="social-table" cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse;">
<tr>
${socialIconsHTML}
</tr>
</table>
</td>
</tr>
</table>
</td>
<td width="15" class="spacer-cell-3 spacer-cell" style="width: 15px; min-width: 15px; font-size: 1px; line-height: 1px;">&nbsp;</td>
<td valign="top" width="100" class="badge-cell" style="width: 100px; text-align: right; padding: 0;">
<img class="badge-image" crossorigin="anonymous" src="${employeeData.badge}" width="100" height="100" style="display: block; width: 100px; height: 100px; border: 0;" alt="Forbes Badge" />
</td>
</tr>
</table>
</td>
</tr>
<tr>
<td class="logo-spacer-row" height="20" style="height: 20px; font-size: 1px; line-height: 1px;">&nbsp;</td>
</tr>
<tr>
<td class="logo-cell" align="left" style="padding: 0;">
<img class="logo-image" crossorigin="anonymous" src="${employeeData.logoImage}" width="320" style="display: block; width: 320px; height: auto; border: 0; margin-top: 20px;" alt="Fox Alliance Logo" />
</td>
</tr>
</table>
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
</center>`;

  return (
    <div dangerouslySetInnerHTML={{ __html: signatureTableHTML }} />
  );
};
