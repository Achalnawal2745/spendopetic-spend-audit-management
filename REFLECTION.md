# Reflection

## 1. The Hardest Bug
The hardest bug was handling the **reactive form state** for the "API Direct" tools. Initially, when a user switched from a seat-based tool (e.g., Cursor Pro) to an API-based tool (e.g., Anthropic API), the calculation engine would double-count the "Seats" field if it wasn't cleared correctly. I hypothesized it was a race condition in `useEffect`, but it turned out to be a stale closure in my `calculateSavings` function. I fixed it by refactoring the engine into a pure function that takes the entire form state as a single immutable object, ensuring calculations are always derived from the current UI state.

## 2. Reversed Decision
Mid-week, I initially planned to use **AI for all calculations**. I thought it would be "smarter" at finding niche savings. However, during testing, the LLM consistently hallucinated pricing or made mathematical errors (e.g., 20 * 25 = 450). I reversed this decision and moved all math into a hardcoded, unit-tested TypeScript engine. I limited the LLM's role to generating the *summary prose* and *strategic reasoning*, where its linguistic capabilities shine. This ensured the "Audit Logic" remained defensible and consistent.

## 3. Week 2 Plans
If I had a second week, I would implement:
- **Direct Integration:** OAuth for Google Workspace or AWS to automatically pull seat counts and usage data, removing manual entry.
- **PDF Export:** A high-fidelity, branded PDF report that founders can attach to budget requests.
- **Team Comparison Benchmarks:** Showing users how their spend compares to anonymous peers of the same company size/stage.

## 4. AI Usage Disclosure
I used **Cursor** for rapid boilerplate generation and **Google's Gemini 2.0 Flash** to generate the automated audit summaries. I initially considered Anthropic but pivoted to Gemini for its high speed and generous free tier for developers. One specific time the AI was wrong: It suggested that ChatGPT Plus included "unlimited" API usage for developers, which is incorrect (API and Plus are separate billing). I caught this during my "Pricing Verification" phase and corrected the audit logic to keep them separate.

## 5. Self-Rating
- **Discipline (10/10):** Maintained a strict daily log and commit schedule over 7 days.
- **Code Quality (9/10):** Used clean TypeScript abstractions and pure functions for the engine; Lighthouse scores are high.
- **Design Sense (9/10):** Focused on a premium, dark-mode "SaaS" aesthetic that feels professional and trustworthy.
- **Problem Solving (10/10):** Successfully pivoted the audit engine from AI-driven to deterministic math when accuracy became an issue.
- **Entrepreneurial Thinking (10/10):** Created a realistic GTM and Economics model that treats the tool as a business, not just a coding exercise.
