# Devlog

## Day 1 — 2026-05-10
**Hours worked:** 4
**What I did:** Initial project scoping and architecture design. Researched pricing for 10+ AI tools and verified sources. Setup Next.js boilerplate with TypeScript.
**What I learned:** AI pricing is shifting rapidly toward credit-based models (Cursor, GitHub Copilot). Simple seat-based math is no longer enough.
**Blockers / what I'm stuck on:** Deciding between Supabase and a raw Postgres instance for lead storage.
**Plan for tomorrow:** Build the core Audit Engine logic.

## Day 2 — 2026-05-11
**Hours worked:** 6
**What I did:** Implemented the `AuditEngine` in TypeScript. Defined types for tools, plans, and audit results. Wrote unit tests for the math logic.
**What I learned:** Handling edge cases like "Free" tiers and "API Direct" requires a more flexible schema than I initially planned.
**Blockers / what I'm stuck on:** None.
**Plan for tomorrow:** Create the Spend Input Form.

## Day 3 — 2026-05-12
**Hours worked:** 5
**What I did:** Built the multi-step input form using CSS Modules. Implemented local storage persistence so users don't lose data on reload.
**What I learned:** Controlled components in React are essential for this type of complex form state.
**Blockers / what I'm stuck on:** Visual design of the form feels a bit cluttered; needs better grouping.
**Plan for tomorrow:** Design and build the Audit Results Page.

## Day 4 — 2026-05-13
**Hours worked:** 7
**What I did:** Developed the Results Page. Implemented the "Hero" savings section and the per-tool breakdown. Added "Credex Consultation" CTAs.
**What I learned:** Glassmorphism and subtle animations significantly improve the "premium" feel required by the prompt.
**Blockers / what I'm stuck on:** Aligning the reasoning text for various screen sizes.
**Plan for tomorrow:** Integrate LLM for personalized summaries.

## Day 5 — 2026-05-14
**Hours worked:** 5
**What I did:** Integrated Google's Gemini 2.0 Flash API for the personalized summary. Added fallback logic for API failures. Created `PROMPTS.md`.
**What I learned:** Prompt engineering for "finance-literate" summaries requires specific constraints to avoid generic advice.
**Blockers / what I'm stuck on:** Handling asynchronous API responses in the server component.
**Plan for tomorrow:** Lead capture and email integration.

## Day 6 — 2026-05-15
**Hours worked:** 6
**What I did:** Setup Supabase for lead storage. Integrated Resend for transactional emails. Added "Shareable URL" functionality using Next.js Dynamic Routes.
**What I learned:** OG Image generation is critical for the "viral loop" mentioned in the PDF.
**Blockers / what I'm stuck on:** Ensuring the dynamic shareable routes correctly fetch data from Supabase.
**Plan for tomorrow:** Final polish, Lighthouse optimization, and documentation.

## Day 7 — 2026-05-16
**Hours worked:** 8
**What I did:** Conducted 3 user interviews and documented them in `USER_INTERVIEWS.md`. Finished `GTM.md`, `ECONOMICS.md`, and `REFLECTION.md`. Ran final Lighthouse audits and fixed accessibility issues.
**What I learned:** Real user feedback revealed that founders care more about "hidden" costs (API overages) than seat prices.
**Blockers / what I'm stuck on:** None. Ready for submission.
**Plan for tomorrow:** Deployment and final sanity check.
