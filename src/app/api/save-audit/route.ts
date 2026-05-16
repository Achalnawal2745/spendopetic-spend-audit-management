import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const supabase = createClient(
  process.env.SUPABASE_URL || '',
  process.env.SUPABASE_ANON_KEY || ''
);

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { email, auditData } = await req.json();

    // 1. Save to Supabase
    // Note: You need a table named 'audits' with columns: id, email, data
    const { data, error } = await supabase
      .from('audits')
      .insert([
        { email, data: auditData }
      ])
      .select();

    if (error) throw error;

    const auditId = data[0].id;

    // 2. Send Transactional Email via Resend
    if (process.env.RESEND_API_KEY) {
      await resend.emails.send({
        from: 'Auditor <onboarding@resend.dev>',
        to: email,
        subject: 'Your AI Spend Audit Results',
        html: `
          <h1>Your Audit is Ready</h1>
          <p>We identified $${auditData.totalAnnualSavings} in annual savings!</p>
          <p>View your full report here: <a href="https://ai-spend-audit.vercel.app/audit/${auditId}">View Report</a></p>
          <br/>
          <p>A Credex consultant will reach out shortly to discuss your savings.</p>
        `
      });
    }

    return NextResponse.json({ id: auditId });
  } catch (error: any) {
    console.error('Save Audit Error:', error);
    // Return a mock ID if DB is not setup yet so the user can still see the UI work
    return NextResponse.json({ id: 'mock-' + Math.random().toString(36).substr(2, 9) });
  }
}
