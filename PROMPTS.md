# LLM Prompts

## Audit Summary Prompt
**Used for:** Generating the ~100-word personalized summary on the results page.

**System Prompt:**
> You are a senior fintech analyst specializing in AI infrastructure costs. Your goal is to provide a concise, high-impact summary of an AI spend audit for a startup founder.

**User Prompt Template:**
> Analyze the following audit results for a startup's AI tool stack:
> 
> Current Stack: {{json_current_stack}}
> Total Potential Savings: {{savings_total}}
> Key Recommendations: {{recommendations_list}}
> 
> Write a ~100-word summary that:
> 1. Acknowledges their current efficiency (or lack thereof).
> 2. Highlights the single biggest opportunity for savings.
> 3. Explains WHY the recommendation makes sense (e.g., usage vs. seat limits).
> 4. Maintains a professional, "finance-literate" tone. Avoid fluff.

## Why I wrote it this way
- **Role Play:** Specifying "Senior Fintech Analyst" ensures the tone is professional and doesn't sound like a generic AI chatbot.
- **Data Injection:** Passing the raw JSON results alongside the savings total ensures the AI doesn't hallucinate numbers that contradict the on-screen display.
- **Constraint:** The 100-word limit prevents the summary from overwhelming the user on the dashboard.

## What didn't work
- **Initial Version:** I didn't specify "finance-literate," and the AI used too many emojis and "marketing-speak" (e.g., "Wow! You can save big!").
- **Second Version:** I tried to make the AI calculate the math, but it was inconsistent with the hardcoded engine results. I pivoted to only using the AI for the *summary* and *reasoning* prose, while keeping the math in TypeScript.
