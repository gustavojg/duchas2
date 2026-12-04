# 0006 — Retention of requests: a single retention value and automatic deletion

Estado: aceptada · 2026-11-14

## Context

The form collects personal data and photos of homes. The PRD requires the privacy page to show the retention
period by reading **the same value** that the automatic deletion uses (90 days by default, configurable) and the
deletion to happen at startup and once a day.

## Decision

- `retencion_dias` in `web/content/config.json`, with an override through `RETENCION_DIAS`; a single function
  (`web/src/lib/config.ts`) reads it, and both the build (privacy page) and the server use it.
- `borrarCaducadas(db, dataDir, dias, ahora)` deletes expired rows and photos and the IP records outside
  the window; it runs at startup, every 24 h and with `pnpm limpieza`.
- IP only as an HMAC; photos outside the public directory.

## Discarded alternatives

- **Duplicated value** (text on the page and a constant on the server): they drift apart.
- **System cron**: another piece to configure; the single process is enough for the MVP.

## Consequences

- If `RETENCION_DIAS` is changed on the server, the site must be regenerated with the same value; the README
  says so and startup warns if the server value differs from the one used in the build (it is written to
  `web/out/build-info.json`).
