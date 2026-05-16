import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SpendOptic | Clarity for Your AI Infrastructure Costs",
  description: "Get an instant, data-backed audit of your AI spend and identify thousands in annual savings. The 'Mint' for AI infrastructure.",
  openGraph: {
    title: "SpendOptic | Clarity for Your AI Infrastructure Costs",
    description: "Get an instant, data-backed audit of your AI spend and identify thousands in annual savings.",
    url: "https://ai-spend-audit.vercel.app",
    siteName: "SpendOptic",
    images: [
      {
        url: "https://ai-spend-audit.vercel.app/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Spend Audit | Stop Overpaying for AI Tools",
    description: "Identify thousands in annual overspend on your AI stack in 60 seconds.",
    creator: "@credex",
    images: ["https://ai-spend-audit.vercel.app/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <nav style={{ 
          padding: '1.5rem 0', 
          borderBottom: '1px solid var(--border)', 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          right: 0, 
          background: 'rgba(10, 10, 12, 0.8)', 
          backdropFilter: 'blur(10px)',
          zIndex: 100 
        }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontWeight: '800', fontSize: '1.5rem', letterSpacing: '-0.02em' }}>
              SPEND<span className="premium-gradient">OPTIC</span>
            </div>
            <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
              <a href="#how-it-works" style={{ color: 'var(--text-muted)' }}>Pricing</a>
              <a href="#about" style={{ color: 'var(--text-muted)' }}>Docs</a>
              <button className="btn-primary" style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem' }}>
                Login
              </button>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
