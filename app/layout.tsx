import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Faraz Lab — AI Connect & Release-Readiness Assistant",
  description:
    "Interactive engineering project explorer and Release/QA readiness assistant powered by TensorPass AI Connect and a stateless MCP server.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
