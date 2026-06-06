import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "CollegeDiscover — Find Your Perfect College",
  description: "Discover, compare, and choose the best colleges in India.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif", margin: 0, backgroundColor: "#f9fafb", minHeight: "100vh" }}>
        <Navbar />
        <main>{children}</main>
        <footer style={{ backgroundColor: "white", borderTop: "1px solid #e5e7eb", marginTop: "4rem", padding: "2rem 1rem" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", textAlign: "center", color: "#6b7280", fontSize: "0.875rem" }}>
            <p style={{ fontWeight: 600, color: "#374151", marginBottom: "0.25rem" }}>CollegeDiscover</p>
            <p>Helping students find their perfect college in India.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
