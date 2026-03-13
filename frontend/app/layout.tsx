import type { Metadata } from "next";
import "./globals.css";
import { Layout as ShellLayout } from "../src/app/components/Layout";

export const metadata: Metadata = {
  title: "SAGE",
  description: "Strategic Advisor for Growth and Engagement",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ShellLayout>{children}</ShellLayout>
      </body>
    </html>
  );
}
