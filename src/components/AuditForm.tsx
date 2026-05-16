'use client';

import { useState, useEffect } from 'react';
import { ToolInput, ToolName, runAudit, AuditResult } from '@/lib/audit-engine';

const AVAILABLE_TOOLS: ToolName[] = [
  'Cursor', 'GitHub Copilot', 'Claude', 'ChatGPT', 
  'Anthropic API', 'OpenAI API', 'Gemini', 'Windsurf', 'v0'
];

const PLAN_OPTIONS: Record<string, string[]> = {
  'Cursor': ['Hobby', 'Pro', 'Business'],
  'GitHub Copilot': ['Individual', 'Business', 'Enterprise'],
  'Claude': ['Free', 'Pro', 'Team'],
  'ChatGPT': ['Free', 'Plus', 'Team'],
  'Gemini': ['Free', 'Pro'],
  'Anthropic API': ['Direct API Usage'],
  'OpenAI API': ['Direct API Usage'],
  'Windsurf': ['Pro'],
  'v0': ['Pro']
};

export default function AuditForm({ onComplete }: { onComplete: (result: AuditResult) => void }) {
  const [tools, setTools] = useState<ToolInput[]>([]);
  const [currentTool, setCurrentTool] = useState<ToolName>('Cursor');
  const [currentPlan, setCurrentPlan] = useState<string>('');
  const [seats, setSeats] = useState<number>(1);
  const [monthlySpend, setMonthlySpend] = useState<number>(0);

  // Persistence logic
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('audit_form_state');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed && Array.isArray(parsed)) {
            setTimeout(() => setTools(parsed), 0);
          }
        } catch (e) {
          console.error('Failed to parse saved state');
        }
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('audit_form_state', JSON.stringify(tools));
  }, [tools]);

  const addTool = () => {
    const newTool: ToolInput = {
      name: currentTool,
      plan: currentPlan || PLAN_OPTIONS[currentTool][0],
      seats,
      monthlySpend
    };
    setTools([...tools, newTool]);
    // Reset inputs
    setSeats(1);
    setMonthlySpend(0);
  };

  const removeTool = (index: number) => {
    setTools(tools.filter((_, i) => i !== index));
  };

  const handleAudit = () => {
    const result = runAudit(tools);
    onComplete(result);
  };

  return (
    <div className="glass-card" style={{ maxWidth: '800px', margin: '2rem auto' }}>
      <h3 style={{ marginBottom: '1.5rem' }}>Add your AI tools</h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Tool</label>
          <select 
            value={currentTool} 
            onChange={(e) => setCurrentTool(e.target.value as ToolName)}
            style={{ width: '100%', padding: '0.8rem', background: '#1a1a1c', border: '1px solid var(--border)', color: 'white', borderRadius: '8px' }}
          >
            {AVAILABLE_TOOLS.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Plan</label>
          <select 
            value={currentPlan} 
            onChange={(e) => setCurrentPlan(e.target.value)}
            style={{ width: '100%', padding: '0.8rem', background: '#1a1a1c', border: '1px solid var(--border)', color: 'white', borderRadius: '8px' }}
          >
            {PLAN_OPTIONS[currentTool].map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Seats / Users</label>
          <input 
            type="number" 
            value={seats} 
            onChange={(e) => setSeats(Number(e.target.value))}
            style={{ width: '100%', padding: '0.8rem', background: '#1a1a1c', border: '1px solid var(--border)', color: 'white', borderRadius: '8px' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Monthly Spend ($)</label>
          <input 
            type="number" 
            value={monthlySpend} 
            onChange={(e) => setMonthlySpend(Number(e.target.value))}
            style={{ width: '100%', padding: '0.8rem', background: '#1a1a1c', border: '1px solid var(--border)', color: 'white', borderRadius: '8px' }}
          />
        </div>
      </div>

      <button className="btn-primary" onClick={addTool} style={{ width: '100%', marginBottom: '2rem' }}>
        Add to Stack
      </button>

      {tools.length > 0 && (
        <div style={{ marginBottom: '2rem' }}>
          <h4 style={{ marginBottom: '1rem' }}>Current Stack</h4>
          {tools.map((tool, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', marginBottom: '0.5rem' }}>
              <span>{tool.name} ({tool.plan}) — {tool.seats} seats</span>
              <div>
                <span style={{ marginRight: '1rem' }}>${tool.monthlySpend}/mo</span>
                <button onClick={() => removeTool(i)} style={{ background: 'none', border: 'none', color: 'var(--accent-red)', cursor: 'pointer' }}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="muted">Enter your current AI stack. We&apos;ll calculate the most efficient path forward.</p>
      <button 
        className="btn-primary" 
        disabled={tools.length === 0}
        onClick={handleAudit}
        style={{ width: '100%', background: 'var(--accent-green)', color: 'black' }}
      >
        Run Spend Audit
      </button>
    </div>
  );
}
