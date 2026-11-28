import type { Metadata } from "next";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ruby Roo -- Turnkey Consultancy for Education & Business Strategy",
  description:
    "Fixed scope. Clear price. Finished outcome. Education consultancy and business strategy that delivers, not advises.",
  keywords: [
    "Ruby Roo",
    "consultancy",
    "education",
    "strategy",
    "marketing",
    "apprenticeships",
    "Skills England",
    "business strategy",
    "turnkey consultancy",
  ],
  authors: [{ name: "Ruby Roo" }],
  openGraph: {
    title: "Ruby Roo -- Turnkey Consultancy for Education & Business Strategy",
    description:
      "Fixed scope. Clear price. Finished outcome. We build what others only advise on.",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@200,300,400,500,600,700&f[]=satoshi@300,400,500,700,300i,400i,500i,700i&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        {children}
      </body>
    </html>
  );
}
