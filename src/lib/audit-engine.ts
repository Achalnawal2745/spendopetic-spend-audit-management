export type ToolName = 
  | 'Cursor' 
  | 'GitHub Copilot' 
  | 'Claude' 
  | 'ChatGPT' 
  | 'Anthropic API' 
  | 'OpenAI API' 
  | 'Gemini' 
  | 'Windsurf' 
  | 'v0';

export type PlanName = string;

export interface ToolInput {
  name: ToolName;
  plan: PlanName;
  monthlySpend: number;
  seats: number;
}

export interface AuditRecommendation {
  toolName: ToolName;
  currentSpend: number;
  recommendedAction: string;
  potentialSavings: number;
  reason: string;
}

export interface AuditResult {
  totalMonthlySavings: number;
  totalAnnualSavings: number;
  recommendations: AuditRecommendation[];
  isHighSavings: boolean;
}

const PRICING: Record<ToolName, Record<string, number>> = {
  'Cursor': {
    'Hobby': 0,
    'Pro': 20,
    'Business': 40,
  },
  'GitHub Copilot': {
    'Individual': 10,
    'Business': 19,
    'Enterprise': 39,
  },
  'Claude': {
    'Free': 0,
    'Pro': 20,
    'Team': 25, // Min 5 seats usually
  },
  'ChatGPT': {
    'Free': 0,
    'Plus': 20,
    'Team': 30, // Monthly
  },
  'Anthropic API': {},
  'OpenAI API': {},
  'Gemini': {
    'Free': 0,
    'Pro': 20,
  },
  'Windsurf': {
    'Pro': 15,
  },
  'v0': {
    'Pro': 20,
  }
};

export function runAudit(tools: ToolInput[]): AuditResult {
  const recommendations: AuditRecommendation[] = [];
  let totalMonthlySavings = 0;

  for (const tool of tools) {
    let rec: AuditRecommendation | null = null;

    // Logic: Redundant coding tools
    if (tool.name === 'ChatGPT' && tool.plan === 'Plus' && tools.some(t => t.name === 'Cursor')) {
      rec = {
        toolName: tool.name,
        currentSpend: tool.monthlySpend,
        recommendedAction: 'Cancel Subscription',
        potentialSavings: tool.monthlySpend,
        reason: 'Cursor Pro includes access to the same flagship models, making ChatGPT Plus redundant for developers.'
      };
    }

    // Logic: Seat Overkill for Team plans
    if (tool.name === 'Claude' && tool.plan === 'Team' && tool.seats < 5) {
      const proCost = 20 * tool.seats;
      const currentCost = 25 * 5; // Team often has 5 seat minimum
      if (currentCost > proCost) {
        rec = {
          toolName: tool.name,
          currentSpend: tool.monthlySpend || currentCost,
          recommendedAction: 'Switch to Pro Individual',
          potentialSavings: (tool.monthlySpend || currentCost) - proCost,
          reason: `You are paying for a 5-seat minimum but only have ${tool.seats} users. Switching to Individual Pro saves money.`
        };
      }
    }

    // Logic: Switch to Annual
    if (!rec && tool.monthlySpend > 0) {
      // Basic recommendation for anything else: Annual billing
      const annualSavings = tool.monthlySpend * 0.2; // Assuming 20% discount
      rec = {
        toolName: tool.name,
        currentSpend: tool.monthlySpend,
        recommendedAction: 'Switch to Annual Billing',
        potentialSavings: annualSavings,
        reason: 'Most AI vendors offer a 20% discount for annual commitments.'
      };
    }

    if (rec) {
      recommendations.push(rec);
      totalMonthlySavings += rec.potentialSavings;
    }
  }

  return {
    totalMonthlySavings,
    totalAnnualSavings: totalMonthlySavings * 12,
    recommendations,
    isHighSavings: totalMonthlySavings > 500
  };
}
