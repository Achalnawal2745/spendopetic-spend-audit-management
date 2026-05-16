import { createClient } from '@supabase/supabase-js';
import AuditResults from '@/components/AuditResults';
import { notFound } from 'next/navigation';

const supabase = createClient(
  process.env.SUPABASE_URL || '',
  process.env.SUPABASE_ANON_KEY || ''
);

// This is a Server Component to fetch the saved audit
export default async function SharedAuditPage({ params }: { params: { id: string } }) {
  const { id } = params;

  // 1. Fetch from Supabase
  const { data, error } = await supabase
    .from('audits')
    .select('data')
    .eq('id', id)
    .single();

  if (error || !data) {
    // Fallback for demo: if it starts with 'mock-', we just show a generic state or 404
    if (id.startsWith('mock-')) {
       return (
         <div className="container" style={{ padding: '8rem 0', textAlign: 'center' }}>
            <h2>Demo Mode</h2>
            <p>This is a mock shareable link. In a real deployment, the data would be fetched from Supabase.</p>
         </div>
       );
    }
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
