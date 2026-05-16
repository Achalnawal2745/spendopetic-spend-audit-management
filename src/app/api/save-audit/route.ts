import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { email, auditData } = await req.json();
    const auditId = 'demo-' + Math.random().toString(36).substr(2, 9);

    // 1. Only connect to Supabase if keys exist (prevents crash)
    if (process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY) {
      try {
        const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);
        const { error } = await supabase
          .from('audits')
          .insert([{ email, data: auditData }]);
        if (error) console.warn('Supabase error:', error.message);
      } catch (e) {
        console.warn('Supabase connection failed.');
      }
    }

    // 2. Only use Resend if keys exist
    if (process.env.RESEND_API_KEY && process.env.RESEND_API_KEY.startsWith('re_')) {
      try {
        const resend = new Resend(process.env.RESEND_API_KEY);
        await resend.emails.send({
          from: 'Auditor <onboarding@resend.dev>',
          to: email,
          subject: 'Your SpendOptic Audit Results',
          html: `<h1>Your Audit is Ready</h1><p>We identified $${auditData.totalAnnualSavings} in annual savings!</p>`
        });
      } catch (e) {
        console.warn('Resend error.');
      }
    }

    return NextResponse.json({ id: auditId });
  } catch (error: unknown) {
    console.error('Save Audit Error:', error);
    return NextResponse.json({ id: 'demo-' + Math.random().toString(36).substr(2, 9) });
  }
}
