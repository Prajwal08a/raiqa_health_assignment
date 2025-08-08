import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "Counter App - RAIQA Health Assignment",
  description: "A simple counter application with list management and sorting functionality",
  keywords: ["Counter", "Next.js", "TypeScript", "Tailwind CSS", "RAIQA"],
  authors: [{ name: "RAIQA Health Assignment" }],
  openGraph: {
    title: "Counter App",
    description: "A simple counter application with list management and sorting functionality",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-background text-foreground font-sans">
        {children}
        {/* The usage remains the same, just the import changes */}
        <Toaster />
      </body>
    </html>
  );
}