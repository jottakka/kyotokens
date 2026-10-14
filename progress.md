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
