import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "Kirchenväter – Stimmen der frühen Christenheit",
    template: "%s | Kirchenväter",
  },
  description:
    "Eine moderne Übersicht zu den wichtigsten Kirchenvätern der frühen Christenheit – ihre Biographien, Werke, Werte und theologischen Beiträge.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className="dark">
      <body className="min-h-screen antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
