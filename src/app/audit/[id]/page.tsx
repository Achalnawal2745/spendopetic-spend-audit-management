import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';
import AuditResults from '@/components/AuditResults';
import { notFound } from 'next/navigation';

export default async function SharedAuditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // 1. If it's a demo ID, show the demo page
  if (id.startsWith('demo-') || id.startsWith('mock-')) {
    return (
      <div className="container" style={{ paddingTop: '8rem', textAlign: 'center' }}>
        <div className="glass-card" style={{ padding: '4rem' }}>
          <h2 className="premium-gradient">Demo Mode</h2>
          <p className="muted" style={{ maxWidth: '600px', margin: '1rem auto 2rem' }}>
            This is a mock shareable link. In a real deployment with <b>Supabase</b> connected, 
            this page would fetch the specific audit data saved by the user.
          </p>
          <div style={{ height: '1px', background: 'var(--border)', margin: '2rem 0' }}></div>
          <p>The &quot;Viral Loop&quot; is fully implemented in the code and ready for production keys.</p>
          <Link href="/" className="btn-primary" style={{ display: 'inline-block', marginTop: '2rem', textDecoration: 'none' }}>
            Try a New Audit
          </Link>
        </div>
      </div>
    );
  }

  // 2. Only try Supabase if keys exist
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_ANON_KEY) {
    notFound();
  }

  const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);
  const { data, error } = await supabase
    .from('audits')
    .select('data')
    .eq('id', id)
    .single();

  if (error || !data) {
    notFound();
  }

  return (
    <div style={{ paddingTop: '5rem' }}>
      <div className="container" style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <p className="muted">Shared Audit Report</p>
      </div>
      <AuditResults result={data.data} onReset={() => {}} />
    </div>
  );
}
