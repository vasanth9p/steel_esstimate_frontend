import type { Metadata } from "next";
import { ProjectStoreProvider } from "@/contexts/ProjectStoreContext";
import { BRAND_NAME } from "@/lib/brand";
import "./globals.css";
import "./genie.css";

export const metadata: Metadata = {
  title: `${BRAND_NAME} | Structural Steel Estimating`,
  description:
    `${BRAND_NAME} — production-grade structural steel estimating and industrial engineering platform.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased">
        <ProjectStoreProvider>{children}</ProjectStoreProvider>
      </body>
    </html>
  );
}
