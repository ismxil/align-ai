import type { Metadata } from "next";
import "./globals.css";
import { ProjectProvider } from "@/lib/project-context";
import { ToastProvider } from "@/components/align/toast";

export const metadata: Metadata = {
  title: "Align AI — One design. One shared understanding.",
  description:
    "Upload a product design and generate aligned documentation for product, engineering, marketing, and QA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <ProjectProvider>
          <ToastProvider>{children}</ToastProvider>
        </ProjectProvider>
      </body>
    </html>
  );
}
