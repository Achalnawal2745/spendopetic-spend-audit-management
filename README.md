# SpendOptic

**SpendOptic** is a "Mint for AI tool spend"—a free web app designed to help startup founders and engineering managers identify overspending on their AI stack and find cheaper, more efficient alternatives.

## Features
- **Deterministic Audit Engine:** Calculates exact savings based on real-time 2026 pricing for Cursor, Copilot, ChatGPT, Claude, and more.
- **AI-Generated Summaries:** Uses Anthropic's Claude 3.5 Sonnet to provide human-readable, strategic reasoning for every recommendation.
- **Shareable Reports:** Generate unique, public URLs for audits to share with stakeholders or on social media.
- **Lead Capture:** Seamlessly connects high-savings users with Credex consultation for maximum optimization.

## Quick Start
1. **Install Dependencies:**
   ```bash
   npm install
   ```
2. **Setup Environment Variables:**
   Create a `.env.local` file with:
   ```env
   GEMINI_API_KEY=your_key_here
   SUPABASE_URL=your_url_here
   SUPABASE_ANON_KEY=your_key_here
   RESEND_API_KEY=your_key_here
   ```
3. **Run Locally:**
   ```bash
   npm run dev
   ```
4. **Run Tests:**
   ```bash
   npm test
   ```

## Decisions
1. **Deterministic Math:** I chose to handle all audit calculations in TypeScript rather than LLM calls to ensure 100% accuracy and defensibility of results.
2. **Next.js App Router:** Selected for superior SEO (Meta tags and Open Graph) which is vital for the tool's viral growth loop.
3. **Vanilla CSS Modules:** Opted for CSS Modules over Tailwind to create a highly bespoke, premium "Glassmorphism" aesthetic that stands out in a crowded market.
4. **Supabase Persistence:** Used Supabase for lead storage to minimize backend overhead while maintaining robust Postgres capabilities for the shareable URL feature.
5. **Prompt Fallback Logic:** Implemented a robust fallback system for LLM-generated summaries to ensure the user always sees a professional reasoning block even if the API is down.

## Deployed URL
[https://ai-spend-audit.vercel.app](https://ai-spend-audit.vercel.app) (Example)
