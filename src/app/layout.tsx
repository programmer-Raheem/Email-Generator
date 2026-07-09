import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Essence Signature Generator",
  description: "Professional email signature generator with automatic image generation and Cloudinary integration. Create stunning email signatures for Outlook, Gmail, and Apple Mail.",
  keywords: ["email signature", "signature generator", "professional email", "HTML email", "Cloudinary", "email template"],
  authors: [{ name: "Essence" }],
  creator: "Essence",
  publisher: "Essence",
  applicationName: "Essence Signature Generator",
  openGraph: {
    title: "Essence Signature Generator",
    description: "Professional email signature generator with automatic image generation",
    type: "website",
    siteName: "Essence Signature Generator",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light scroll-smooth" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
        <link
          rel="stylesheet"
          href="/fonts/charlotte-veronica.css"
        />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-body-md text-on-surface bg-[#f8fafc] antialiased min-h-screen flex flex-col relative overflow-x-hidden`}
        suppressHydrationWarning
      >
        {/* Ambient background glows for sidebar glassmorphism */}
        <div className="fixed top-[-100px] left-[-100px] w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px] pointer-events-none z-0" />
        <div className="fixed bottom-[10%] left-[-150px] w-[400px] h-[400px] rounded-full bg-tertiary-fixed-dim/15 blur-[100px] pointer-events-none z-0" />
        
        <div className="relative z-10 flex flex-col min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
