# Production analyzer failure — 4 December 2026

At approximately 19:03 UTC, `GET https://www.digitalguards.ca/api/health` returned HTTP 200 and `{"ok":true}`. This establishes that a Node API is reachable, not that its analyzer is functioning.

A POST to `https://www.digitalguards.ca/api/trpc/scamAnalyzer.analyze` with the legitimate `Origin: https://www.digitalguards.ca`, JSON content type and an empty synthetic input returned HTTP 403 with `{"error":"Cross-origin requests are not allowed"}`. The expected application validation response was never reached. The response included HTTPS proxy headers for Cloudflare/Manus/Railway and no-store/security headers.

A real browser form test at approximately 19:05 UTC used only this synthetic text: “URGENT: Your bank account will close today. Buy gift cards and send the codes to verify your account.” Clicking “Check this message” displayed “We could not complete that request” immediately. No private user text was submitted.

The reviewed server expected `req.protocol` plus Host when APP_ORIGIN was absent. Its development-only HTTPS allowance did not apply behind the production TLS-terminating proxy. This is a concrete production boundary failure before OpenRouter. Model availability is a separate issue and must be tested independently after fixing the origin boundary.

The current request retains the publication-review hold. Production was tested, not modified or redeployed during this investigation. The repaired review build will need an approved publication before the fix reaches this public domain.
