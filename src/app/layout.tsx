
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abdul Samad | Full-Stack Developer & AI Engineer",
  description:
    "Abdul Samad is a Full-Stack Developer and AI Engineer building modern web applications, intelligent systems, and practical digital experiences.",
  keywords: [
    "Abdul Samad",
    "Full-Stack Developer",
    "AI Engineer",
    "React Developer",
    "Next.js Developer",
    "Django Developer",
    "Python Developer",
    "Portfolio",
  ],
  authors: [{ name: "Abdul Samad" }],
  creator: "Abdul Samad",
  openGraph: {
    title: "Abdul Samad | Full-Stack Developer & AI Engineer",
    description:
      "Explore my projects in full-stack development, artificial intelligence, and software engineering.",
    type: "website",
    siteName: "Abdul Samad Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdul Samad | Full-Stack Developer & AI Engineer",
    description:
      "Full-Stack Developer & AI Engineer building meaningful digital products.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
