'use client';

import { useState, useEffect } from 'react';
import { AuditResult } from '@/lib/audit-engine';

export default function AuditResults({ result, onReset }: { result: AuditResult, onReset: () => void }) {
  const [summary, setSummary] = useState<string>('Generating personalized AI summary...');

  useEffect(() => {
    async function fetchSummary() {
      try {
        const res = await fetch('/api/audit-summary', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ auditData: result })
        });
        
        if (!res.ok) {
          throw new Error('API returned an error page');
        }

        const contentType = res.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
          throw new Error("API did not return JSON");
        }

        const data = await res.json();
        setSummary(data.summary || "We've identified significant savings opportunities.");
      } catch (err) {
        console.error('Fetch Summary Error:', err);
        setSummary("We've identified significant savings opportunities. Review the breakdown below.");
      }
    }
    fetchSummary();
  }, [result]);
  const [email, setEmail] = useState<string>('');
  const [shareId, setShareId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const handleSaveAndShare = async () => {
    if (!email) {
      alert('Please enter your email to save and share the report.');
      return;
    }
    setIsSaving(true);
    try {
      const res = await fetch('/api/save-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, auditData: result })
      });

      if (!res.ok) {
        throw new Error('Save API returned an error page');
      }

      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("Save API did not return JSON");
      }

      const data = await res.json();
      setShareId(data.id);
    } catch (err) {
      console.error('Save Audit Error:', err);
      alert('Could not save the report. Please check your internet connection or try again later.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <div className="glass-card" style={{ textAlign: 'center', marginBottom: '3rem', padding: '4rem' }}>
        <p className="muted" style={{ textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>Your Potential Savings</p>
        <h2 style={{ fontSize: '5rem', margin: '1rem 0' }}>
          <span className="premium-gradient">${result.totalAnnualSavings.toLocaleString()}</span>
          <span style={{ fontSize: '1.5rem', color: 'var(--text-muted)' }}>/year</span>
        </h2>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>We identified <strong>${result.totalMonthlySavings.toLocaleString()}/month</strong> in optimizations across your AI stack.</p>
        
        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'left', padding: '1.5rem', borderLeft: '3px solid var(--primary)', background: 'rgba(255,255,255,0.02)' }}>
          <p style={{ fontSize: '1rem', lineHeight: '1.8', color: 'var(--text-main)' }}>{summary}</p>
        </div>
        
        {result.isHighSavings && (
          <div style={{ marginTop: '2rem', padding: '1.5rem', border: '1px solid var(--accent-green)', borderRadius: '12px', background: 'rgba(0, 255, 157, 0.05)' }}>
            <h4 style={{ color: 'var(--accent-green)', marginBottom: '0.5rem' }}>High-Impact Opportunity Detected</h4>
            <p>Your team is eligible for Credex exclusive credits. This could double your identified savings.</p>
            <button className="btn-primary" style={{ marginTop: '1rem', background: 'var(--accent-green)', color: 'black' }}>
              Book Credex Consultation
            </button>
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem', marginBottom: '3rem' }}>
        {result.recommendations.map((rec, i) => (
          <div key={i} className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ flex: 1 }}>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{rec.toolName}</h4>
              <p className="muted">{rec.reason}</p>
            </div>
            <div style={{ textAlign: 'right', minWidth: '200px' }}>
              <div style={{ color: 'var(--accent-green)', fontWeight: 'bold', fontSize: '1.2rem' }}>
                {rec.recommendedAction}
              </div>
              <div style={{ color: 'var(--text-muted)' }}>
                Save ${rec.potentialSavings}/mo
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center' }}>
        <button onClick={onReset} style={{ background: 'none', border: '1px solid var(--border)', color: 'var(--text-muted)', padding: '0.8rem 2rem', borderRadius: '8px', cursor: 'pointer' }}>
          Start New Audit
        </button>
      </div>

      {/* Share Section */}
      <div className="glass-card" style={{ marginTop: '4rem', background: 'linear-gradient(to right, rgba(0,210,255,0.05), rgba(58,123,213,0.05))' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <h3>Save &amp; Share this report</h3>
            <p className="muted">Enter your email to receive a copy of this audit and a unique link to share with your team.</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flex: 1, minWidth: '300px' }}>
            {!shareId ? (
              <>
                <input 
                  type="email" 
                  placeholder="name@company.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ flex: 1, padding: '0.8rem', background: '#1a1a1c', border: '1px solid var(--border)', color: 'white', borderRadius: '8px' }}
                />
                <button 
                  className="btn-primary" 
                  onClick={handleSaveAndShare}
                  disabled={isSaving}
                >
                  {isSaving ? 'Saving...' : 'Get Share Link'}
                </button>
              </>
            ) : (
              <div style={{ background: 'rgba(0,255,157,0.1)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--accent-green)', width: '100%' }}>
                <p style={{ color: 'var(--accent-green)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Report Saved! Your unique link:</p>
                <code style={{ fontSize: '1rem', wordBreak: 'break-all' }}>
                  {window.location.origin}/audit/{shareId}
                </code>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
