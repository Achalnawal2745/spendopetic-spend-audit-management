# Metrics

## North Star Metric
**Total Identified Annual Savings (TIAS)**
- *Why:* This metric directly correlates with user value. If the tool identifies $0 in savings, the user won't convert to Credex. If it identifies $1M, the user is highly likely to engage. It measures the "Utility" of the tool.

## Input Metrics
1. **Audits Completed per Week:** Measures reach and top-of-funnel health.
2. **Average Audit Depth (Number of tools added):** Measures user engagement and data accuracy.
3. **Report Share Rate:** Measures the viral coefficient (K-factor).

## Instrumentation
1. **PostHog:** To track the multi-step form funnel (where users drop off).
2. **Sentry:** To track LLM API failures or audit engine crashes.
3. **Custom DB View:** To track "TIAS" in real-time.

## Pivot Decision Number
**< 2% Audit-to-Consultation Rate.**
If users are seeing savings but NOT booking a call, it means either:
- The savings aren't "believable" (logic needs work).
- The Credex CTA is too weak.
- The target user is too small (e.g., $20/mo savings isn't worth a call).
In this case, we would pivot to an **automated self-service credit purchase** flow instead of a "Consultation" model.
