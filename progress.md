# Kyoto character quality — 2026-10-14

## Completed: hoodie and fan repair (v32)

- Fitted the hoodie torso, curved waist and sleeve openings; repaired equipped-body coverage while preserving original dog geometry/material restoration. No stencil masking.
- Fitted the fan cap and added an approach greeting with planted feet, cap handoff, and neutral return.
- Independent native review: 55 garment poses and six gameplay views accepted. The four previous cuff witnesses hit cloth before body. Fan motion/cap review accepted.
- Native gameplay: walk 16, sprint 22.08, jump and landing preserved. Original dog model, core and movement sources unchanged. No recorded browser warnings/errors.
- Preservation verifier: 31,325 source/output vertices; 31,716 retained original faces; finite normalized weights; exact original geometry/material restoration. Offline authoring rebuild matches the production file.
- Published at https://claude.ai/artifact/Xt7w9RygtqKaSxX92AwrpS as v32, ID `1792007081-d7be`. Downloaded published hoodie and hat files match the accepted local bytes. Published HTML contains the exact local index and 29 `20261014quality3` cache tokens.
- Limits: public viewer still times out here; hosted playback remains unverified. Pose samples do not guarantee all possible collisions. The fitting aid retains 238 uncertified local-plane targets; reviewed native views have no corresponding visible defect.

Evidence: `art/verification/quality-rework-20261014/`. Rebuild inputs and helpers: `art/authoring/hoodie/`.

## Cleanup

Bulky trials, full pose sets, reference copies, videos, provider review transcripts and deployment ZIPs were moved intact to `/Users/fjll/Documents/Codex/2026-10-14/kyotokens-quality-evidence/`. The prior full progress history is archived there. Compact final evidence remains in the checkout. Unrelated `teaser/` work is preserved and excluded from task commits.

## Completed: Sam, Elon and Dario (v33)

User requested better proportions and more visual interest, plus cleanup and proper commits. Existing expressive face art and encounter behavior must remain intact.

Acceptance checks:
1. Balanced stylized head/body proportions, seated neck/head, and distinct readable clothing/build in front, side and rear views.
2. Head and clothing remain attached during idle, talk, walk and flee.
3. Existing dialogue, bark rewards, escape, rocket drop/pickup and restart checks pass on the changed native build; no new browser errors.
4. Preserve accepted Kyoto/fan changes and unrelated work; commit the repair and cameo pass separately.

Bound: one complete candidate plus two focused corrections, then reassess concrete remaining defects. Native writer owns `src/feat_ceos.js`; coordinator owns integration/captures; separate critic reviews frozen images.

State: source accepted, final native verification complete, and v33 publication independently checked from downloaded files.

- Reduced illustrated head width from 2.05 to 1.17–1.21 units, broadened/differentiated bodies, and anchored heads to animated head bones. Preserved all existing expressive faces and physical non-billboarding profile.
- Sam: pale hoodie, teal hem/cuffs, skinned folded hood. Dario: navy/cream cardigan, tan trousers and sewn book motif. Elon: broader charcoal tee with rocket motif. Outfit details follow the existing skeleton.
- Independent visual review: PASS across 11 corrected front/side/rear and idle/talk/walk/run samples. Initial crowded jaws were corrected; diagnostic label projection was repaired without changing production UI.
- Existing checks: 14 gameplay checks plus 13 face-art checks PASS. Native 150-frame/30fps sequence stepped the real game at 60Hz with W and B input, normal camera throughout. All three fled after bark; token increase 3,082 includes existing nearby pickups, rocket dropped and persisted after encounter cleanup. No unexpected browser warnings or errors.
- Final source SHA256 `a362ed501d0692353fe9d5de3664eba3f3555f055866ef83dcfa799b2e4474ae`; index cache version `20261014ceos5`. Original dog/model/core/main and accepted hoodie/fan source hashes unchanged.

Evidence: `art/verification/ceos-rework-20261014/` retains final poses, source hashes, existing check results, native journey summary/video and independent review. Intermediate frames/candidates are archived with the earlier quality evidence. First repair commit: `55d3460`.

Publication: same URL, v33 ID `1792008750-ab5d`, 186 files (2 changed, 184 unchanged). Downloaded `src/feat_ceos.js` exactly matches accepted local bytes; published HTML contains the exact local page, all 29 new cache tokens and no prior token. Readback ZIP SHA256 `068908ca1faf9d635ca0ac8e699e0a7f94ccad40f853b29a7974c36c106277dd`. Publication report records unchanged hoodie/hat/core/main/model hashes.

Normal local preview is ready at `http://127.0.0.1:8874/?mute=1`, state title, no review camera or frozen fixture. Stopped the owned obsolete staging server on port 8875. Fresh navigation to v33 reached the same artifact and sharing state, then displayed the host loading-timeout message. `published-v33-viewer.jpg` records this. Hosted playback remains unverified.

Source, native acceptance, publication byte verification and cleanup are complete. No required implementation remains. Local commits contain the two logical changes; no Git push was requested. Unrelated `teaser/` remains untracked and untouched.


## Dario clothing correction

The user rejected Dario's clothing in v33. The high-contrast cream area is a vertex-color wedge on the original torso, which reads as a blocky exposed chest rather than a clean layered outfit. Replace it with a simple navy shirt; keep his tan trousers, brown shoes, face, proportions, rig and interactions.

Acceptance: (1) no cream chest wedge or scarf-like block; clean readable neckline, (2) front/three-quarter/side and talk/walk/run remain coherent, (3) unaffected actors and game behavior preserved, current native console clean; commit and update same artifact after visual review. Bound: one candidate plus one focused correction, then reassess.

Local result: removed the high-contrast cream vertex-color wedge and book badge; Dario now wears a plain softer navy shirt with the existing tan trousers/brown shoes. No body geometry, rig, face or encounter logic changed. The final source is `749820cd961a6d98ac8f31d3cd1af5888c105f8809144b50775a7c9a6875713a`, cache version `20261014dario8`. Seven native views independently accepted; all 14 existing interaction checks pass and the current browser console is empty. Sam and Elon retain their previous styling. Published as v34 (`1792014237-71c5`) at the same URL, 186 files (2 changed, 184 unchanged). Downloaded source exactly matches the local bytes; served index contains the exact local HTML and all 29 new cache tokens. Publication evidence is in `art/verification/dario-rework-20261014/published-v34-checks.json`.

Final state: local preview restored to title with version `20261014dario8`, freeze false and no review camera. Fresh v34 public viewer still reports its loading timeout; screenshot saved. Source, local visuals/interactions and published byte readback are verified, hosted playback is not. Clothing correction is complete and committed separately; unrelated `teaser/` remains untouched.


## Active — Brazilian Portuguese and city campaign visibility (2026-10-16)

Scope: add an English/Brazilian Portuguese language choice for player-facing UI, controls, menus, objectives, dialogue and dynamically painted text. Inspect the existing Kyoto Agent/Flypod campaign assets and native placements, then repair missing distribution/visibility with the approved artwork. Preserve gameplay, character assets and unrelated teaser work. Use the existing publication URL and local commits under the prior authorization.

Acceptance checks:
1. PT-BR covers title/pause/end, HUD and controls, map/albums, quests/abilities/dialogue, loading/accessibility; language selection persists and English can be restored.
2. Existing campaign art loads without missing assets; Kyoto Agent and Flypod ads/flyers are physically placed and visible on normal city routes, with native screenshots and placement/texture evidence.
3. Gameplay checks remain functional, no unexpected runtime errors, desktop/mobile labels fit, and no change to model assets or movement pace.
4. Document what happened to the campaign, verify published bytes and keep commits scoped.

Bound: two implementation/verification passes, then reassess specific remaining failures; do not weaken acceptance. Current finding: six campaign print placements still exist; visibility and distribution need live inspection.

Local implementation and verification complete; publication awaits action-time confirmation under the latest user-supplied AGENTS.md.

| Check | Verdict | Evidence |
| --- | --- | --- |
| PT-BR UI, persistent choice and English restoration | PASS in sampled title/pause/results, map, photos, family, abilities, HUD and Flypod flow | Desktop/mobile JPGs; `localization-checks.json`; `final-preview.json` |
| Original art loads and distributed physical campaign | PASS: 24 prints = 6 originals + 14 new supported-facade flyers + 4 existing billboard faces | `ads-native.json`, `ads-checks.json`, both flyer street/detail views and billboard detail views |
| Behavior and layout | PASS: 14 CEO checks; one full Flypod pickup/delivery/install with 1,000-token reward; 60 Hz actual walk 16/sprint 22.08; phone 390x844 labels fit; clean final console | `ceos-checks.json`, `flypod-delivery-checks.json`, `movement-60hz.json`, `mobile-*.jpg`, `browser-console.json` |
| Preserve assets, scoped commit and publication readback | Local preservation PASS; publication PENDING | Original six campaign rasters and hoodie byte-equal to HEAD; `source-checks.json`; deployment patch prepared outside checkout |

Final code version: `20261016ptbr5`; 680+ dictionary entries, canonical per-node/attribute source tracking, explicit display setters and text-texture redraw. The independent reviewer found two P2s (ambiguous reverse lookup and per-frame quest DOM replacement); both were fixed and independently accepted. Existing CEO and delivery evidence was obtained on ptbr4 with the same corrected runtime/display code; ptbr5 adds catalog corrections and selects a western existing billboard frame. Final title, mobile screens, movement, ads/assets and console were checked on ptbr5. No gameplay movement constants or model assets changed.

Diagnosis: the six old prints were never removed. Three were at Oracle Park, with one flyer each downtown, Mission and Japantown. Ordinary 180-unit culling plus this sparse clustering made them easy to miss. Fourteen new paper placements have nine actual facade-triangle contacts each; all image inputs load, with zero pending/error. Four existing frames retain their geometry/supports/colliders and fit the approved original art without stretching or cropping.

Limits: the original raster ads remain in English. Billboard visibility depends on buildings and viewing angle; flyer and Market billboard street views use the normal camera, while billboard detail views use staged cameras. Sampled UI coverage is verified, not an exhaustive walkthrough of every random line. No hosted change or new hosted playback claim has been made. Latest AGENTS.md requires confirmation immediately before publication, superseding earlier blanket deployment authorization.

Outputs: `art/verification/ptbr-city-20261016/`; runtime patch and old/new SHA manifest at `/Users/fjll/Documents/Codex/2026-10-14/kyotokens-quality-evidence/deployment-v35/` (21 runtime files, expected hosted total 188). The local preview is restored to the normal title with PT-BR persisted, freeze false and no review camera. Unrelated `teaser/` remains untouched. Next: confirm publication to the same Claude artifact, then read back every changed file's bytes and the served HTML.

## Completed locally — Treat Sense and more physical posters

Task: add a readable treat-scent trail for Flypod Fetch that follows streets around buildings, plus more of the existing wall and pole posters throughout the city. Preserve PT-BR/English, campaign rewards, character assets and movement. Local commits remain authorized; publication still requires action-time confirmation.

Acceptance checks:
1. Treat Sense has a visible desktop/touch control and keyboard shortcut; carrying a folder automatically leads to a reachable Flypod front tray, with clear destination/status text in both languages.
2. The route uses the current world's validated walk graph and street corridors. Every displayed segment remains walkable; it turns around buildings, reroutes after deviation, and never substitutes a blocked straight line or changes shared enemy flow fields.
3. Native gameplay shows warm treat/bone markers and drifting scent wisps, with bounded geometry/particles; pause, delivery, restart and completion clear or update the trail. Verify the actual delivery reward and mobile layout.
4. Add another 16 supported-facade flyers and 12 grounded pole banners using unchanged approved art. Verify counts, mounts, loaded textures, native street views and a clean console.

Bound: one implementation plus two focused correction passes; reassess concrete failures after that. Next: implement isolated street routing and the scent presentation, then extend poster placements and verify the current native build.


Local result: `20261016scent4` adds the R/touch Treat Sense control and automatically enables it after folder pickup. Private A* searches favour street/sidewalk cells, retain validated corners and check both endpoint directions. A clear final segment of at most 2.2 metres avoids a detour at the tray. Warm bone treats, drifting scent wisps, a lime ribbon and arrival ring use bounded buffers and normal depth testing. There is no steering or through-building fallback.

| Check | Verdict | Evidence |
| --- | --- | --- |
| Desktop/touch control, automatic tray destination, bilingual text | PASS | `gameplay-checks.json`, `language-check.json`; portrait/landscape JPGs and `mobile-layout.json` have no visible control overlaps |
| Street routes, deviation recovery, shared flow preservation | PASS for six witnesses on final source; all segments walkable in both directions | `route-audit.json`: six ready routes, zero invalid segments, unchanged shared flow; largest six-route search 6.9ms on this machine; `gameplay-checks.json` records successful reroute |
| Visual scent, delivery and lifecycle | PASS | Final street JPG; 26 bones/78 wisps in the long-route witness, bounded at 30/96; drift, R toggle, pause/resume and zero-distance arrival verified; actual Taco pickup through robot delivery/install awards exactly 1,150 tokens once and guides to next folder |
| Physical campaign expansion, assets and console | PASS | `ads-native.json` and `ads-checks.json`: 52 total prints, 30 facade flyers with nine contacts each, 12 new poles with four clamps each and maximum base spread 0.0064m; zero pending/errors; normal Market wall/pole JPGs; empty console; `source-checks.json` preserves 50 tracked campaign/model/core files |

Independent source review: limited PASS with no concrete P1/P2; native evidence subsequently resolves the reviewed trail/mobile/delivery questions. Syntax checks and `git diff --check` pass. Evidence: `art/verification/treat-sense-20261016/`.

Limits: only Taco was delivered end to end in this pass. All-five completion and restart were checked with an explicitly labelled synthetic lifecycle fixture. Phone layout/route failure/long-distance witnesses were taken on scent3; final scent4 changes only the verified last-metre finish and arrival/click captions. Search timings are sampled on this machine. Approved raster art remains in English. No external publication or Git push has occurred.

Next: the cumulative v35 patch includes the earlier unpublished PT-BR and city campaign work plus Treat Sense and this expansion (expected 189 hosted files). Confirm publication immediately before uploading to the existing Claude artifact, then verify hosted bytes. The latest user AGENTS.md requires this confirmation.


## Publication v35 — explicitly approved, Sonnet requested

The human approved publication and asked Sonnet to perform it. Sent the exact 22-file cumulative runtime ZIP and SHA manifest to the original Claude artifact chat with Sonnet 5.5 selected. Require v34 baseline hashes before writing, unchanged sharing/URL, 189 final files, exact served-file readback and model/hoodie preservation. Bound: one publication request plus one concrete correction if needed. Status: complete. Sonnet 5.5 published v35 (`1792170661-4bb2`) to the same URL with unchanged anyone-with-link sharing and 189 files. Downloaded `kyotokens-v35-readback.zip` independently: SHA256 `9df1ad32f96ebfdf8a1351e4c9a26592063150ba792975b99dbfe9ca363f77c2`; all 21 JavaScript files byte-equal to accepted local source, and the served index contains the exact 40,410-byte local HTML plus the service wrapper. All 32 cache/version tokens are `20261016scent4`, with no prior token. Sonnet verified v34 baselines before writing, unchanged sizes for 167 other files and exact hoodie/Kyoto-model hashes. Evidence: `art/verification/treat-sense-20261016/published-v35-checks.json` and publication/viewer JPGs. A fresh public viewer still says Still loading; hosted gameplay is unverified. Earlier pending-publication notes above are superseded by this result. No Git push was requested or performed.


## Completed locally — Opus repair: scent and Pascal transitions

User rejected the v35 trail presentation and reported the pursuing character in a T-pose. Delegate both repairs to Claude Opus 5.5 at medium effort in an isolated worktree; coordinator reviews and verifies before integration. Preserve the accepted dog/clothes, city prints, localization, movement pace, routes and rewards.

Acceptance: (1) a restrained readable scent turns along streets, with no dense bone/steam wall or visually noisy ribbon; normal gameplay and mobile captures, (2) diagnose the actual pursuing Pascal rig and show moving limbs through actual chase plus idle/restart transitions; no silent missing animation/binding, (3) route collision/deviation, delivery reward and UI remain functional; clean native console and preserved unrelated assets. Bound: one Opus implementation plus two focused corrections, then reassess remaining defects. Publication needs action-time confirmation after local visual acceptance.

Provider note: the exact CLI invocation used `claude-opus-5-5 --effort medium`, but failed before any inference with an expired OAuth session. No retry or source change occurred. Switched to the authenticated original Claude web chat, selected Opus 5.5, supplied exact v35 sources/models/visual witnesses, and explicitly requested medium effort. The web UI has no effort selector, so medium is a requested instruction, not a verified runtime setting. Opus must return a repair ZIP without publishing; review/integration stays in the isolated worktree.


Accepted Opus candidate 1, integrated as `20261016opus1`. The trail now uses a 26m lead of sparse soft amber motes, variable spacing/lifetime, small upcoming-turn curls and a warm goal cue; the literal bone row, lime ribbon and steam decals are gone. Rendering is bounded to 80 motes and at most two scent draws. Pascal alone gets a 1.4s catch-hug hold, 0.35s call/skate debounce and phase preservation when re-entering a still-fading loop. Shared rigClone/retarget, other actors and model assets are untouched.

| Acceptance | Verdict | Current native evidence |
| --- | --- | --- |
| Readable scent presentation, real street turn and touch display | PASS in sampled views | `scent-street-turn.jpg`, portrait/landscape JPGs; drifting point buffers and reduced-motion static check; 247 rendered mote centers sampled at ten route positions, zero blocked centers |
| Pascal animates through actual chase, catch and restart | PASS for sampled gameplay; exact reported T-pose not reproduced | `pascal-chase-normal-a.jpg`, `pascal-chase-normal-b.jpg`, `pascal-catch-hug-detail.jpg`; actual player input and evolving arm/leg quaternions; catch remains hug beyond one second, restart switches to reach; `animation-checks-summary.json` and `pascal-native-checks.json` |
| Route, UI, campaign and preservation | PASS | Six ready routes with zero invalid segments and unchanged shared flow; deviation recovery, R/touch toggle, pause/resume, EN/PT-BR, labelled synthetic completion/reset; actual Taco delivery/install awards 1,150 once then routes to next folder; console empty; 57 tracked asset/core/world/campaign/localization files unchanged against v35; syntax and diff checks pass |

The user confirmed the affected character is Pascal on rollerblades. Opus proved two specific defects: the catch hug was overwritten by the arms-out call clip on the next step, and repeated call/skate switches reset clips to frame zero. Its model/mixer analysis did not reproduce a literal skeletal T-pose. The normal call gesture still spreads its arms during some other stops. Native review confirms motion and repaired transitions in the sampled chase/catch/restart states; this is not a guarantee for every possible pose.

Outputs: `art/verification/scent-pascal-repair-20261016/`. The accepted preview ran in the isolated managed worktree on port 8875, then exact source bytes were integrated into main and verified running there on port 8874 (Opus Pascal wrapper, 26m trail, all 52 ads loaded). Test fixtures were cleared by a fresh title reload. Source hashes and byte-equality checks are recorded in `source-checks.json`.

Provider: selected Opus 5.5 in the original authenticated Claude web chat; medium effort was explicitly requested there but cannot be verified because the web UI has no effort selector. The CLI's exact medium invocation failed before inference due to expired OAuth and was not retried. Full candidate ZIP/report remain in the external evidence archive. No new publication or Git push has occurred. Next: confirm publication of the prepared three-file v36 patch to the same artifact, then verify served bytes.


## Active — Flypod branding and closer, obvious interaction

User asked for the Flypod logo, an obvious usable station and a closer interaction point. Reuse the unchanged official mark; preserve the accepted drone/arm/quad, delivery animation, rewards, recent Opus scent/Pascal repairs and unrelated teaser work. Local commits remain authorized; publishing the combined repair still requires action-time confirmation.

Acceptance: (1) readable official branding and a visible front interaction marker/status in normal gameplay, with EN/PT-BR and touch affordance, (2) a reachable, clearly aligned front interaction point closer than the old 5.35m centre offset, with a wider forgiving trigger and no activation through the back or while busy, (3) real pickup/delivery/install/reward once at each existing pad; safe actor/rotor clearance, updated scent endpoint, reset, clean console and unchanged assets. Bound: one implementation plus two focused corrections.

Baseline: receive tray is at local z2.3; reserved collision circle radius4.1 means the walking player centre cannot get closer than4.8. Current route goal5.35 and trigger enforces z>=4.78. The original exact logo is only0.24m on the drone and0.36m on the floor. Sixteen native visible-avatar samples (idle/walk/trot/run, four phases each) give maximum planar radius1.91185m; rotor-envelope bound is2.04164m. Proposed circle radius3.6 plus player collision0.7 leaves0.3465m sampled radial clearance, and allows a4.55m front goal (0.8m closer). Existing controlled handoff geometry/waypoints stay unchanged.

Implementation reassessment: the first front label wrapped too narrowly; the second native pass resolved its width/anchor and last-step scent copy. Phone testing then exposed an uncovered screen-edge overflow. Extend this local pass by one bounded responsive clamp correction and rerun the affected views/journeys; original acceptance checks remain unchanged.

The same phone pass also proved the existing touch-look surface intercepted the world-label button. Move only Flypod tags into a dedicated HUD layer above that touch surface, preserving distance/building/banner/menu hiding, and verify a real visible-button click starts the existing delivery. Touch captions now use Tap/Toque.

Final surface correction: a native downward ray proved the Japantown plaza top is y0.04, covering the floor cue at y0.028. Raise only the marker to y0.06 and apron print to y0.055. Recheck final visibility and preserve the already passing delivery/clearance evidence: no collider, tray, sign, animation or reward geometry changed.


Completed locally as `20261016flypod6`. The unchanged official mark is now 0.39m on a supported 1.4m front fascia, with a FLYPOD wordmark. Both stations have an E floor marker and a branded status/button: Bring a project folder, Deliver folder, or Delivery in progress. Touch uses Tap/Toque. The button stays inside the viewport and sits above the touch-look surface; distance, building, drone, banner and menu hiding remain active.

The front goal moved from z5.35 to z4.55 (0.8m closer). The collision reservation keeps its 4.1m radius and moves 0.5m rearward, allowing a front player centre near z4.30 while retaining side/reward clearance. The trigger widens from 1.25m to 1.65m, with a front-only z4.22 threshold and shared readiness for keyboard, touch and labels. Actual delivery readiness overrides the scent planner's extra 0.2m margin in its arrival caption.

| Acceptance | Verdict | Evidence |
| --- | --- | --- |
| Official branding, visible front floor marker and EN/PT-BR/touch affordance | PASS in sampled normal desktop and emulated touch portrait/landscape views | `station-logo-and-marker.png`, `desktop-ready-pt.png`, `phone-ready-pt.png`, `phone-landscape-ready-en.png`; phone control remains on screen and actual hit target is its button |
| Closer reachable front, forgiving trigger, no back/busy activation | PASS | Walked to z4.3029 through W input at Japantown; front goal4.55 is unblocked at both stations; wide-front case accepted, back/too-close/too-far/air/skate/busy cases rejected; six ready routes with zero invalid segments |
| Real delivery/reward/reset and preservation | PASS within stated samples | Visible phone-button handoff at JP delivers/installs Mochi for1,000; E at Oracle delivers/installs Ballpark for1,600; exactly two ledger entries and2,600 savings after repeated E; both pads return idle/safety active; actual start resets all five folders and ledger. 64 avatar pose/heading samples test8,383,680 triangles with zero sign intersections; controlled handoff vertex gap minimum0.3387m. Conservative sampled rotor gap0.3465m and reward-dock gap0.2263m.59 tracked source/model/campaign files preserved, including Opus Pascal, hoodie and original dog; handoff begin/tick byte-identical to8093964; syntax/diff checks pass |

Evidence: `art/verification/flypod-usability-20261016/`. Full pickup/delivery journeys ran on flypod5; flypod6 changes only the two non-colliding floor-print heights and cache token. Final flypod6 normal desktop branding, marker, readiness and clean current-navigation console were rechecked. A deliberately diagnostic scene-wide raycast logged one earlier missing-camera Sprite error; the corrected mesh-only ray proved the paving issue, and the final navigation has no warnings/errors. Raw log classification is retained.

Limits: avatar clearance is sampled, touch is browser emulation, and test setup placed the player near each project/station rather than walking across the whole city. The Oracle pickup/front marker was staged; delivery/install/reward logic and E were real. Published hosting remains v35; no upload, publication or Git push occurred. The cumulative six-runtime-file v36 ZIP (Opus repairs plus this Flypod change) is prepared and entry bytes verified: `/Users/fjll/Documents/Codex/2026-10-14/kyotokens-quality-evidence/deployment-v36/kyotokens-v36-opus-flypod.zip`; the adjacent `manifest.json` records v35 baseline hashes, current hashes and expected189 hosted files (6 changed/183 unchanged). Next: obtain action-time confirmation before uploading/publishing to the existing artifact, as required by the latest user AGENTS.md.
