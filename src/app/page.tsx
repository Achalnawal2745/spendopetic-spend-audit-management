'use client';

import { useState } from 'react';
import Link from 'next/link';
import AuditForm from '@/components/AuditForm';
import AuditResults from '@/components/AuditResults';
import { AuditResult } from '@/lib/audit-engine';

export default function Home() {
  const [result, setResult] = useState<AuditResult | null>(null);

  return (
    <main>
      {!result ? (
        <div className="container" style={{ paddingTop: '8rem', paddingBottom: '8rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h1 className="premium-gradient">Stop Overpaying for AI.</h1>
            <p style={{ fontSize: '1.5rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 2rem' }}>
              Get an instant, data-backed audit of your AI spend and identify thousands in annual savings in 60 seconds.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button className="btn-primary" onClick={() => {
                const element = document.getElementById('audit-form');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}>
                Start Free Audit
              </button>
              <button style={{ background: 'none', border: '1px solid var(--border)', color: 'var(--text-main)', padding: '0.8rem 2rem', borderRadius: '8px', cursor: 'pointer' }}>
                How it works
              </button>
            </div>
          </div>

          <div id="audit-form">
            <AuditForm onComplete={(res) => setResult(res)} />
          </div>

          {/* Social Proof Section */}
          <div style={{ marginTop: '8rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div className="glass-card">
              <p style={{ fontStyle: 'italic', fontSize: '1.1rem', marginBottom: '1rem' }}>
                &quot;The audit took 2 minutes and found $12k in annual overspend we didn&apos;t even know we had. Switching to Credex credits was a no-brainer.&quot;
              </p>
              <p className="muted" style={{ fontWeight: '600' }}>&mdash; Sarah J., CTO at Flux</p>
            </div>
            <div className="glass-card">
              <p style={{ fontStyle: 'italic', fontSize: '1.1rem', marginBottom: '1rem' }}>
                &quot;Finally, a &apos;Mint&apos; for my AI tools. The reasoning was so solid our CFO approved the switch immediately.&quot;
              </p>
              <p className="muted" style={{ fontWeight: '600' }}>&mdash; David K., Head of Engineering at ScaleUp</p>
            </div>
          </div>
        </div>
      ) : (
        <AuditResults result={result} onReset={() => setResult(null)} />
      )}

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '4rem 0', marginTop: '4rem' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontWeight: '800', fontSize: '1.2rem', color: 'var(--primary)' }}>CREDEX</span>
            <span style={{ marginLeft: '1rem', color: 'var(--text-muted)' }}>&copy; 2026 SpendOptic</span>
          </div>
          <div style={{ display: 'flex', gap: '2rem', color: 'var(--text-muted)' }}>
            <Link href="#" className="hover-white">Privacy</Link>
            <Link href="#" className="hover-white">Terms</Link>
            <Link href="#" className="hover-white">Twitter</Link>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        .hover-white:hover {
          color: white;
        }
      `}</style>
    </main>
  );
}
