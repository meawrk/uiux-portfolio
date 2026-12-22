import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mukhamad Eko Arifudin — UI/UX Designer Portfolio",
  description:
    "Portfolio UI/UX Design Mukhamad Eko Arifudin. Merancang pengalaman digital yang sederhana, jelas, dan bermakna untuk web, mobile app, dan design system.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="font-sans antialiased selection:bg-blue-500/30 selection:text-blue-600 dark:selection:text-blue-200">
        {children}
      </body>
    </html>
  );
}
