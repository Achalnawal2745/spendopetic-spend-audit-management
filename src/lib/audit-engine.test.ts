import { describe, it, expect } from 'vitest';
import { runAudit, ToolInput } from './audit-engine';

describe('Audit Engine', () => {
  it('identifies redundant ChatGPT Plus when using Cursor', () => {
    const stack: ToolInput[] = [
      { name: 'Cursor', plan: 'Pro', seats: 1, monthlySpend: 20 },
      { name: 'ChatGPT', plan: 'Plus', seats: 1, monthlySpend: 20 }
    ];
    const result = runAudit(stack);
    const redundancy = result.recommendations.find(r => r.toolName === 'ChatGPT');
    expect(redundancy?.recommendedAction).toBe('Cancel Subscription');
    expect(redundancy?.potentialSavings).toBe(20);
  });

  it('detects seat overkill on Claude Team plan', () => {
    const stack: ToolInput[] = [
      { name: 'Claude', plan: 'Team', seats: 2, monthlySpend: 125 } // 25 * 5
    ];
    const result = runAudit(stack);
    const rec = result.recommendations.find(r => r.toolName === 'Claude');
    expect(rec?.recommendedAction).toBe('Switch to Pro Individual');
    expect(result.totalMonthlySavings).toBeGreaterThan(0);
  });

  it('recommends annual billing for active tools', () => {
    const stack: ToolInput[] = [
      { name: 'GitHub Copilot', plan: 'Individual', seats: 1, monthlySpend: 10 }
    ];
    const result = runAudit(stack);
    expect(result.recommendations[0].recommendedAction).toBe('Switch to Annual Billing');
    expect(result.recommendations[0].potentialSavings).toBe(2); // 20% of 10
  });

  it('flags high savings cases correctly', () => {
    const stack: ToolInput[] = [
      { name: 'Claude', plan: 'Team', seats: 50, monthlySpend: 1250 }
    ];
    const result = runAudit(stack);
    // 20% savings on 1250 is 250... wait, let's make it bigger
    const bigStack: ToolInput[] = [
      { name: 'Cursor', plan: 'Business', seats: 100, monthlySpend: 4000 }
    ];
    const bigResult = runAudit(bigStack);
    expect(bigResult.isHighSavings).toBe(true);
  });

  it('handles empty stack gracefully', () => {
    const result = runAudit([]);
    expect(result.totalMonthlySavings).toBe(0);
    expect(result.recommendations.length).toBe(0);
    expect(result.isHighSavings).toBe(false);
  });
});
