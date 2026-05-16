# Architecture

## System Diagram
```mermaid
graph TD
    User((User)) -->|Input Form| Frontend[Next.js Frontend]
    Frontend -->|Audit Data| Engine[Audit Engine Logic]
    Engine -->|Results| ResultsPage[Audit Results Page]
    Engine -->|Payload| LLM[Anthropic Claude API]
    LLM -->|Personalized Summary| ResultsPage
    ResultsPage -->|Email Capture| Backend[Supabase / Postgres]
    Backend -->|Confirm Email| Resend[Email Service]
    ResultsPage -->|Share| ShareURL[Unique Shareable Link]
```

## Data Flow
1. **Input:** User provides tool stack, seat counts, and monthly spend via a multi-step form.
2. **Analysis:** The `Audit Engine` (TypeScript) processes inputs against hardcoded pricing rules and heuristics (e.g., identifying seat overkill or better plan fit).
3. **Synthesis:**
    - Math results are generated locally for immediate feedback.
    - An LLM (Claude 3.5 Sonnet) generates a human-readable summary of the savings opportunities.
4. **Persistence:** Audit data is saved to a PostgreSQL database (Supabase) to generate a unique ID for sharing.
5. **Output:** User sees a hero-style dashboard with savings totals, per-tool breakdowns, and a "Credex Consultation" CTA for high-value leads.

## Tech Stack Choice
- **Next.js 15 (App Router):** Chosen for its robust SEO (Open Graph tags required by assignment), server-side rendering for shareable pages, and rapid development.
- **TypeScript:** Ensuring type safety for complex audit calculations.
- **Vanilla CSS (CSS Modules):** Providing maximum control over design aesthetics to meet the "Visual Quality" requirement without the constraints of a component library.
- **Supabase:** For quick, reliable persistence and built-in lead storage.
- **Resend:** For transactional emails with a high deliverability rate.

## Scaling to 10k Audits/Day
To handle 10k audits daily, I would:
1. **Cache LLM Responses:** Use Redis to cache personalized summaries for similar stack profiles to reduce API costs.
2. **Edge Functions:** Move the Audit Engine logic to the Edge to minimize latency for global users.
3. **Queueing:** Use a message queue (like BullMQ or Upstash) for email sending and database writes to ensure the UI remains responsive under load.
4. **Rate Limiting:** Implement strict per-IP rate limiting to prevent abuse of the LLM API.
