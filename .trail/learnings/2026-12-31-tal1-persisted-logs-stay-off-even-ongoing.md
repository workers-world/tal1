---
title: tal1 persisted logs stay off even if Dashboard already disabled them
author: Ongoing-z
date: 2026-12-31
branch: dev_00_03_00
id: l-69d6ceb3
scope: repo
status: active
src: agent
touches:
  - cloudflare.config.ts
---

## Decided
- Keep tal1 `observability.logs`, `traces`, and `issues` disabled in `cloudflare.config.ts` for both production and preview. Production settings already had logs off, but the repo still had `enabled: true`; the next deploy would turn Workers Logs back on and refill the account Observability quota.
- Exception hub still writes structured console JSON. Crash localization uses sch1 Intake evidence plus each producer Worker Logs. AE `invocation_slo` stays on.

## Tried and ruled out
- Leaving tal1 traces enabled: traces have counted toward Observability ingestion since 2026-12-01, and tal1 is about half of account invocations because every tailed producer call invokes it.

## Watch out
- Dashboard-only disable is not enough. `cf deploy` overwrites live settings from `cloudflare.config.ts`.
- Do not add `tail_consumers` on tal1 itself.

In the code: `tal1/cloudflare.config.ts`, `tal1/src/exception-hub.ts`
