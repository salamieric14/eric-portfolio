import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eric — Security-First Full-Stack Web Developer",
  description:
    "Portfolio of Eric (Salami Muami), a Security-First Full-Stack Web Developer specializing in React, Next.js, TypeScript, Node.js, Python (Django & FastAPI), PostgreSQL, Supabase, and Cybersecurity (TryHackMe SOC L1).",
  keywords: [
    "Full-Stack Developer",
    "Next.js Developer",
    "React",
    "TypeScript",
    "Node.js",
    "Python",
    "FastAPI",
    "Django",
    "PostgreSQL",
    "Supabase",
    "Cybersecurity",
    "SOC L1",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#fafafb] text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
        {children}
      </body>
    </html>
  );
}
