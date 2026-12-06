import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fedinant Okuku — Full-Stack Software Engineer",
  description: "Full-Stack Software Engineer | AI Evaluation | Rust | Ubuntu/Linux. Builder of NHIF Pro and PromptGrade AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}