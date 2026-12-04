# Digital Guardians: reference-led frontend rebuild

4 December 2026 · Frontend implementation audit

## Scope and reference

This revision is an original, substantial frontend rebuild for Digital Guardians, a free online-safety and everyday-technology learning service for older adults in Peterborough, Ontario. It adapts the **layout patterns**, not the brand or content, of the supplied 100xEngineers screenshots and [reference examination notes](REFERENCE_REBUILD_2026-12-04.md). No browser was used during this delegated implementation.

The reference contributes an off-white canvas, compact header, dark utility strip, oversized bold sans headline with solid-colour emphasis, right-hand animated card composition, strong contrast bands, square bordered cards, learning pathways, and closing FAQs. No reference logo, photograph, testimonial, review, claim, deadline, countdown, or code was copied. This rebuild uses the existing Digital Guardians crest, local media, product functions and actual contact details.

## Five-line direction

**Product:** patient online-safety and everyday technology guidance for older adults in Peterborough, Ontario.

**Character:** assured, neighbourly, hands-on.

**World:** community learning tables, clear notes, familiar devices, and practical safety habits.

**Moments:** a café guidance scene with layered, explicitly labelled example-safety cards; and a full-width, clearly sourced message-checking and tech-help workspace.

**Signature:** small bordered step-number tabs, paired with a restrained pausable connection trace in the hero practice panel.

## Audit and intentional changes

The earlier reading-first version had already removed the original gradients, glows, shimmer, automatic workshop-photo advance and unverifiable success messages. Those safeguards remain. This pass addresses the gap between that restrained version and the user's stronger visual direction:

| Previous condition                                         | Rebuild treatment                                                                                                                   |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Dark hero with Georgia display type                        | Off-white hero, self-hosted DM Sans display at roughly 70px on wide desktop and weight 750, navy type and solid cobalt emphasis     |
| Photo-only hero did not demonstrate the service            | Existing café illustration paired with an example message, a pause reminder and an independent-verification step                    |
| Similar light sections lacked editorial rhythm             | Mint promise strip, ice helper workspace, dark process band, light learning/training sections and coral reporting emphasis          |
| Guide list was useful but visually undifferentiated        | Four substantive bordered learning-path cards, preserving all four guide routes and reading times                                   |
| Analyzer did not feel like the main working surface        | Larger container, two-column heading and privacy notice, numbered input/result panels, larger textarea and full-width submit action |
| Footer began as a directory                                | Support-led closing heading and contact CTA, then resource navigation and the genuine email/phone                                   |
| Repeated safety/accessibility questions required inference | Six native disclosure FAQs on cost, AI limits, privacy, unavailable AI, Peterborough support and reading settings                   |

## Visual system and the nine passes

1. **Spacing:** the implementation uses a 4px-based rhythm, 32px desktop page edges, 20px narrow edges, 24–40px card/workspace padding, and 96px desktop / 56px mobile section spacing. The workspace and learning cards fill the available content width rather than shrinking into a marketing mockup.
2. **Colour:** navy `#0c2342` and cobalt `#2457c5` anchor the identity. Off-white `#f8f9f7`, white and ice `#eaf2ff` carry reading content. Mint `#bdebdc` signals calm learning/next steps; coral `#f5af96` marks pause-and-check moments. Both light accents use navy ink. There are no hue gradients, glows, text effects or backdrop blurs.
3. **Icons:** the existing Lucide set supports actual actions and the teaching example, rather than decorating every card title. Presentational icons are hidden from assistive technology where their accompanying text supplies the meaning.
4. **Copy:** the hero names familiar tasks; the practice panel is labelled **“A practice example, not a live check”** and **“Example message.”** It is not fabricated participant activity, a testimonial, or analyzer output. No new participation counts, guarantees or service claims were invented.
5. **Type:** the self-hosted variable DM Sans font stays. Georgia is removed from the hero. Large, bold sans typography is an explicit user override of Unslop's default lighter-weight treatment. Body text remains 18px with persistent 20px/22px options; input and privacy text remain at the reading size.
6. **Layout:** an asymmetric hero gives text and the practice panel separate reading space. The existing homepage sections retain their sequence; FAQs are appended after emergency guidance. On narrow screens, working surfaces and multi-column content stack in reading order.
7. **Details:** restrained square/4px corners, bordered step tabs, complete button/field states and visible focus replace soft generic card treatment. The mobile navigation returns focus to its trigger on Escape. Native FAQ disclosures work without custom animation or an accordion dependency.
8. **Visuals:** no media was generated or replaced. The café and library illustrations stay labelled illustrative AI-generated scenes, not documented participants. Original workshop photographs retain manual previous/next controls and no watermark. Downloads and local asset delivery are unchanged.
9. **Motion:** slow connection traces and a maximum 4px vertical teaching-card drift live only in the hero practice panel. They share the same environmental/user pause policy. No package, canvas, WebGL, pointer tracking, random particles, polling, per-frame React updates, heavy visual filter, or scroll-jacking was introduced.

This applies the craft principles of Unslop by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), **CC BY 4.0**, with the user's explicit exceptions for bold display type and restrained continuous hero animation. It does not copy the skill's examples or third-party implementation code.

## Analyzer preservation contract

The frontend keeps both existing tRPC mutation paths, trimmed input payloads, mode-switch/reset behavior, input length limits, loading/error states, copy/share behavior and data rendering. The backend transport/API is owned by the separate backend task; no server transport, runtime configuration or package file was changed by this frontend work.

The following safety boundaries remain prominent:

- Text may be processed by **OpenRouter and its AI provider**; remove private details before submission.
- Automatic redaction can miss sensitive details and is not a privacy guarantee.
- AI can be wrong and cannot establish that a message is safe or genuine.
- Model-reported confidence is not a measured guarantee of accuracy.
- Local safety-check results are **wording-based checks, not live AI**; they cannot verify the sender or confirm safety. Parent integration adds category-based configuration, usage-limit, timeout and response/safety-check explanations without exposing upstream errors.
- Local quick guides are **not personalised AI answers**.
- GitHub Pages is explicitly a design preview with no live AI. Its input/submit remain disabled and the submit handler returns before mutation.
- Result updates retain `aria-live="polite"` and busy status. Public feedback never labels local output as AI.

The stronger empty-state wording is **“A place to pause, not a guarantee.”** Backend response diagnostics may be integrated by the parent after this frontend handoff; they should remain secondary to source labels and should never disclose submitted text, upstream bodies or credentials.

## Motion and accessibility contract

`HeroNetwork` retains the existing pure eligibility policy and event-driven lifecycle. The initial render is static. Motion starts only with media-query change support and IntersectionObserver, on a wide screen, without reduced-motion/high-contrast/forced-colour preferences, while visible and in view, and when the user has not paused it.

A native 44px-minimum button says **Pause animation / Resume animation** and controls the entire practice-panel frame. The frame's `data-running` state controls both CSS traces and card drift. Scrolling offscreen or hiding the tab pauses CSS play state without discarding an explicit user pause. Listeners and observers are cleaned up on unmount.

Widths at or below 900px and reduced motion disable card motion and moving traces. Saved high contrast and OS contrast/forced colours remove decorative geometry. Meaningful copy, teaching cards, image captions and calls to action remain normal HTML in every mode. CSS safeguards apply independently of React timing. Text remains on solid surfaces, not over the network or an uncontrolled image. High-contrast hover styling for the footer action is explicitly kept readable.

These are implementation safeguards and automated-source evidence, not a claim of certified accessibility compliance. The existing text-size/contrast control remains available at narrow sizes. Final rendered-device checks are still required.

## Preservation checklist

The crest, Peterborough identity, `info@digitalguards.ca`, `+1 (705) 772-5140`, four learning guides, workshop/calendar routes, archived scam reference disclosures, emergency/reporting links, quizzes, original manual workshop gallery, and four original PPTX downloads remain. All assets and the font stay local under `/media/`.

The footer retains the discreet **Site design · ScaffoldStudioCo** credit. It is not applied to participant photographs or to controls. Asset provenance and font licensing remain in [media credits](../media/CREDITS.md).

## Validation evidence

For this rebuild:

- `pnpm check` passed after implementation and again after reviewing the shared workspace.
- `pnpm exec vitest run server/designSystem.test.ts server/portability.test.ts` passed: **24 tests**, including **20 design tests** and **4 portability tests**.
- Targeted Prettier formatting/checks passed on the owned frontend files and design test.
- Targeted `git diff --check` passed on the owned tracked frontend/test files.

The design tests cover the new palette, bold self-hosted sans display, real source/contact preservation, static teaching-panel rendering, native FAQs, full-width workspace hooks, unchanged mutation/preview safety, local fallback honesty and event/observer cleanup guards. The motion policy test exercises all 255 blocked combinations of its eight gates, plus the eligible state and user pause/resume.

Computed WCAG relative-luminance ratios on declared solid token pairs:

| Pair                           |   Ratio |
| ------------------------------ | ------: |
| Navy reading text on off-white | 14.90:1 |
| Secondary text on ice          |  5.60:1 |
| White on cobalt action         |  6.47:1 |
| Ice on navy                    | 13.97:1 |
| Secondary text on navy         | 10.27:1 |
| Navy on mint                   | 12.05:1 |
| Navy on coral                  |  8.58:1 |

The automated contrast test checks additional normal token pairs at 4.5:1 or higher. These calculations do not substitute for checking every rendered interaction state.

No browser, full production/static build, live AI request, deployment, Git commit, new imagery or package change was performed by this frontend subtask. Backend changes visible in the shared workspace belong to the separate backend task and are not evidence of this frontend's API testing. Earlier standalone release/browser observations are historical and are not claimed as validation of this rebuild.

## Parent integration and final review

After integrating API diagnostics, the parent should rerun the full tests and both production/static builds. Visually review desktop, 900px breakpoint and narrow mobile; also test 22px text, saved high contrast, OS reduced motion, keyboard navigation, native FAQs, pause persistence across offscreen/hidden transitions, manual gallery controls and both analyzer modes. Check that captions and controls do not overlap or clip at enlarged text sizes. The no-browser restriction means this visual review was intentionally deferred.

GitHub Pages remains a static-preview host, not a live Node/OpenRouter deployment. A working preview is not proof that the existing production site or domain has changed. The previous standalone migration and hosting limits remain documented in [Standalone](STANDALONE.md), [Security](SECURITY.md), [GitHub release steps](GITHUB_RELEASE.md) and the [README](../README.md).

## Completed parent review — 4 December 2026

The parent reviewed rendered desktop home/resources/about pages and actual 1440px, 900px and 375px browser layouts. The 23 interaction checks passed: no horizontal overflow at normal and 22px text sizes; saved high contrast; actual teaching-card movement; pause/resume and user-pause persistence; offscreen suspension; reduced-motion static mode; hidden decorative geometry in high contrast; keyboard FAQ operation; mobile-menu Escape focus return; visible 3px textarea focus; both forms returning displayed structured guidance; and no uncaught browser errors. Hidden-tab suspension has deterministic lifecycle/policy coverage; this browser pass did not independently simulate a real tab visibility transition. No speed score, accessibility certification or whole-browser compatibility claim follows from these checks.

The browser scam example returned HTTP 200 with `source: ai`, a dangerous verdict, specific flags and independent-verification advice. An initial tech-help request correctly returned a local quick guide after its 12-second AI timeout. A later 18-second attempt reached the provider but its 1,800-token reply was truncated; it was rejected rather than presented as AI. The final repair increases only the guide token cap to 3,200, preserving schema/safety checks, one attempt and the bounded deadline. Provider variability remains a real limitation, not hidden by the interface.

After the categorical outage UI integration, TypeScript, all 209 default tests and both production/static builds passed. Five live tests remain opt-in; the delegated production-mode live suite passed all five before the final deadline/token adjustment. Final-source test/build results and the last browser confirmation are recorded in the API repair document. Publication and domain migration remain pending owner review.
