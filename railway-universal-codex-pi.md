# Railway "Universal Codex Pi" — architecture & repair note
Updated: 2026-12-24 (ET). Project 35932ce9-0f9b-4bba-8f84-6a9d6b895205. All services are Railway **Bun Functions** (one TS file each, image ghcr.io/railwayapp/function-bun:1.4.4, no repo). Edit with Railway MCP `update-function-source-code` (projectId, serviceId, environmentId, full code). Keep $0: no plan upgrades or paid add-ons.

Goal (Joseph): eventually map the universe with the pi-mapping Universal Codex, with Fibonacci Knot Theorem / Quantum / Doppler hooks.

## Environments
- production e9af6156-c7fe-4faa-8ed8-e5331afd697b
- Env ec5cc86f-8e62-47f5-8868-4098b0a5e735

## Services and live URLs (verified 2026-12-24)
| Service | Env | URL | Status |
|---|---|---|---|
| universal-codex-pi-app (ad277301) | production | https://universal-codex-pi-app-production.up.railway.app | 200, **v1.1.0**, /api/self-test 22/22, deployment 8855c81b-8287-486b-becd-dbc4784303d2 |
| universal-codex-pi-app | Env | https://universal-codex-pi-app-env.up.railway.app | 200, v1.0.1 (older build: v1 mapper only) |
| universal-codex-pi-next (e3a070e4) | production | https://universal-codex-pi-next-production.up.railway.app | 200, v0.2.1 |
| universal-codex-pi-next | Env | https://universal-codex-pi-next-env.up.railway.app | 200, v0.2.1 |
| universal-codex-pi-core (91618e34) | Env | https://universal-codex-pi-core-env.up.railway.app (domain added today) | 200, v0.1.0, self-test 4/4 |
| universal-codex-pi-core | production | none — service has no configuration in production | n/a |

## What each service does
- **app (production)** — most advanced mapper. `POST /api/map` (v1: finite-difference velocity/acceleration, Pi phase from normalized time, Fibonacci weight, 8-sector cyclic descriptor). `POST /api/map/v2` adds position-angle Pi phase atan2(y,x), Fibonacci damping D(i,N)=1-0.4472*i/N, radial magnitude, and a figure-eight (4_1) reference descriptor (determinant 5, Alexander t^-1-3+t, volume 2.0298832128) that explicitly keeps knotIdentityVerified=false. `GET /api/backtest/jupiter-saturn-1802-2020` and `POST /api/backtest` do a chronological 70/30 held-out interval backtest (mean-interval baseline vs Fibonacci 1:1:2 weighted prior-3); Pi-only and Knot-8 are "not_scored". On the Jupiter–Saturn data the Fibonacci model is ~5.6% WORSE than baseline (MAE 149.6 vs 141.7 days) — report honestly. `GET /api/self-test`, `GET /api/fibonacci?n=`. `POST /api/chat` proxies an assistant model server-side (currently returns 402: provider says billing/credits required).
- **app (Env)** — earlier v1 mapper only (/api/map, /api/health, /api/fibonacci).
- **next (both)** — research workbench UI: client-side motion mapper (spacetime.v2), Pi digit explorer (Math.PI precision only), Fibonacci generator, classical QEL pair-agreement toy simulation, JSON validate/export. Server routes: /api/health, /api/fibonacci only (mapping is computed in the browser).
- **core (Env)** — cross-domain encoder `POST /api/encode` (normalize, Pi head/tail phases, golden-ratio Fibonacci weights, Knot-8 descriptors), `POST /api/planetary` (two-body Kepler solver), `POST /api/biology/forecast` (linear-drift baseline), `POST /api/quantum/analyze` (count histogram entropy, optional CHSH), `POST /api/chsh`, `POST /api/ablation/compare`, `GET /api/self-test`. Sends CORS `Access-Control-Allow-Origin: *`.

## Wiring
- No service calls another. Each UI calls only its own relative /api routes. Railway injects RAILWAY_SERVICE_*_URL variables for app/next, but no code reads them. Core is not referenced anywhere.
- app/next do not send CORS headers and return 404 to OPTIONS; core does support CORS.

## Repairs made 2026-12-24
1. app production `/api/self-test` returned HTTP 500: the self-test passes bare numeric timestamps, but runHistoricalBacktest only accepted strings or {timestamp}. Fixed parser to accept numbers. Also fixed self-test check "v2 feature count" which expected 16 for 17 demo samples (now compares to demo length). Deployment 543d1129-0b2a-4d6b-bac0-6703861efd52, version 1.0.2, self-test 11/11.
2. core (Env) had no public domain (unreachable). Generated universal-codex-pi-core-env.up.railway.app (domain id 0be3a945). All endpoints verified 200.
3. Removed Hugging Face links (third-party branding) from next in both environments (deployments 80a50e9c production, 92e90f95 Env; v0.2.1) and from app production; relabeled the app chat panel from "Ollama Cloud / GLM" to "Codex Pi assistant" (backend unchanged).

## Open gaps / next steps for the daily routine
- core is absent from production; the connector cannot add an existing function to another environment ("Service has no configuration in this environment"). Options: promote via dashboard, or port core's modules (/api/encode, planetary, quantum, ablation) into app production as routes. Not done to avoid creating a duplicate service.
- app Env is behind production (no v2, backtest, self-test). Consider syncing it to the repaired production code.
- Add a real cross-service link: e.g. app server-side proxy to core's /api/encode and /api/ablation, or a /api/codex index listing all modules. Add CORS to app/next if browsers will call across services.
- Chat on app production fails with 402 (provider billing). For $0, switch to a free model path or hide the panel when unavailable.
- No Doppler / Acoustic Atlas hook exists yet in any service.
- Mathematical honesty: Pi/Fibonacci/Knot-8 features are exploratory descriptors; figure-eight identity is unverified; backtest shows Fibonacci weighting underperforms the baseline on Jupiter–Saturn intervals.
- Local copies: src/ (original deployed code), patched/ (repaired code).

## v1.1.0 Codex Pi benchmark suite — deployed to production 2026-12-24 10:35 AM ET
- Deployment **8855c81b-8287-486b-becd-dbc4784303d2** (SUCCESS), service universal-codex-pi-app (ad277301), production env e9af6156-c7fe-4faa-8ed8-e5331afd697b. Deployed with Railway MCP update-function-source-code. $0 spend. Deployed code sha256 9eb2e0eb...b1fd3 matches local bench/app-v110.tsx exactly. Previous deployment 543d1129 (v1.0.2) is REMOVED (rollback candidate if needed).
- Fix: bench/app-v110.tsx had "Unterminated string literal" because ui_section.html (stored pre-escaped with backslash-quotes) and ui_script.js were inserted with raw newlines. Rebuilt from bench/app-v110-noui.tsx with bench/build2.py, which un-escapes the section and JSON-escapes both fragments before inserting them (section before the footer, script before </script></body>). Footer label updated to "v1.1". The broken file is kept as bench/app-v110.broken.tsx.
- New routes:
  - GET /api/codex-benchmark?dataset=planets|isotopes|ligo|all&mode=pi|fibonacci|figure8|all&trials=N&includeData=false
  - POST /api/codex-benchmark/run (JSON body with the same options)
  - GET /api/codex-benchmark/mapping?dataset=... (pi-digit mapping tables)
  - UI: new panel "6 · Codex Pi benchmark" on / with a dataset selector and All / pi-digit / Fibonacci / Figure-8 mode buttons.
- Existing routes unchanged: /api/health, /api/map, /api/map/v2, /api/backtest, /api/backtest/jupiter-saturn-1802-2020, /api/fibonacci, /api/self-test (now 22 checks), /api/chat.
- Live verification: / 200 with the benchPanel section and script; /api/self-test 200, 22/22 PASS; /api/codex-benchmark?dataset=planets&mode=all&trials=1000 200 JSON (universal-codex.benchmark.v1, v1.1.0); mapping and includeData=false 200. Headless Chrome on the live page: clicked "All modes", got "Benchmark complete" with 17 tables across 3 datasets and no JS errors.
- Data: 701 pi digits (BigInt Machin), 9 NASA planetary bodies (Sun..Neptune, ordered), 21 radioisotopes, 350 GWOSC confirmed mergers.
- Benchmark summary (default 10,000 trials, 176 tests, Bonferroni threshold 0.000284, 11 uncorrected p<0.05):
  - pi digits: consistent with chance on every dataset/target (smallest p ~ 0.15, isotopes binding energy). pi works as a deterministic index/address, not a predictor.
  - Fibonacci index: planets log distance r=0.991 (p~0.0001) and log period r=0.991 (p~0.0003). This reflects ordering outward from the Sun (a position trend), not a Fibonacci-specific signal.
  - Figure-eight index phase: planets log distance/period r~-0.81 (p~0.025); LIGO chi_eff r=0.120 (p~0.026). None survive Bonferroni.
  - Physics baselines (Kepler third law, mean log half-life, chirp mass from component masses) remain the reference.
