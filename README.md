# Kyoto(kens) — Pacing the Frontier

<p align="center"><img src="art/kyotokens-agent-cover-clean-v4.png" alt="Kyoto(kens) game cover" width="360"></p>

A static, single-page Three.js browser game. You play Kyoto, a golden retriever let loose on a
stylized San Francisco: collect the **K Y O T O** letters, bark at agents, hack drones, chase the
CEO duo, snap 15 album photos, and surf out to Alcatraz.

There is **no build step** — the files in this repo are the shipped game. No server code, no
database. Non-commercial parody fan game.

**Play:** <https://claude.ai/artifact/Xt7w9RygtqKaSxX92AwrpS>

## Run locally

The game is plain static files, but it loads ES-free `<script>` tags and uses `fetch` for its
models, so it must be served over HTTP (opening `index.html` from the filesystem will fail).

```sh
python3 -m http.server 8765
```

Then open <http://localhost:8765>.

Any static file server works; the only requirement is that `.json` files are served with a sane
MIME type, which `python3 -m http.server` does.

### Silent run

Append `?mute=1` to start with all audio muted (handy for automated checks):

<http://localhost:8765/?mute=1>

## Controls

| Input | Action |
|---|---|
| `W` `A` `S` `D` (or arrows) | Move |
| `Shift` | Sprint |
| `Space` | Jump |
| `B` | Bark (scares pedestrians, stuns agents) |
| `Q` | Open the Kyotoken wheel, then `1`–`8` to deploy an ability |
| `E` / `Enter` | Interact with whatever is in front of you |
| `L` | Map |
| `Tab` | Photo album |
| `J` | Family album |
| `P` | Pause / resume |
| `Esc` | Close the open panel / release the mouse |
| Mouse drag | Look around |
| Click | Start the run; click prompts to act |

On touch devices a virtual stick, jump/bark buttons, and an action bar appear automatically.

## Kyoto Agent city update

Kyoto starts in a dark purple hoodie with the violet code emblem. Kyoto Agent ads use the
supplied icon and desk portrait separately. Oracle Park has a hero billboard and wall flyers;
a few more ads appear around the city. Japantown includes a Peace Pagoda, cherry trees,
shops, and a bronze Kyoto memorial thanking him for helping San Francisco against Godzilla.

**Flypod Fetch:** find five lime project folders, press `E` to fetch them, then bring them to
one of the friendly Flypod bots in Japantown or near Oracle Park. The official logo on its front
marks the receiving tray; walk to the floor marker and press `E` or tap **Deliver folder**. The
front interaction point is 0.8m closer, with a wider trigger and a visible ready/busy status. Open the
map with `L` or tap the objective card: `F` marks folders and `D` marks deploy bots.
Completed projects earn 6,500 tokens in total. The savings are a fictional game score;
the quest makes no external deployments or claims about real hosting costs. A new run resets it.

**Treat Sense:** press `R` or tap the nose/bone button to follow a visible scent of treats.
Before pickup it leads to a reachable folder approach. Picking up a folder turns it on automatically
and changes the destination to an available Flypod front tray. Sparse warm amber scent motes rise, curl and fade along a short 26-metre lead, with small curls
marking upcoming turns. The trail follows the city's walk graph, favouring streets and sidewalks.
The trail reroutes after a detour, pauses during the robot handoff, and ends at the real `E` interaction.
It never steers Kyoto or replaces a missing route with a line through a building. Toggle it off any time.

Brand references: [Flypod docs](https://docs.flypod.dev/), [Flypod](https://flypod.dev/),
[Kyoto Agent](https://kyotoagent.dev/). The Flypod mark is the official favicon SVG, with
charcoal `#0b0f12`, lime `#b7f84a`, and ivory `#f2f4f7` from the live site stylesheet.
The two Kyoto reference images remain unchanged in `art/campaign/`.

**Language:** choose English or Português (Brasil) on the title, pause or results screen.
The choice persists locally; `?lang=pt-BR` or `?lang=en` also selects a language. UI, objectives,
dialogue, accessibility labels and painted menu text switch without resetting the run.
Brand names and original campaign artwork remain as supplied.

**City campaign:** the six original physical prints remain. Thirty additional Kyoto Agent/Flypod
flyers use supported street facades around Mission Rock, Market, downtown, Mission, Marina,
Pier 39 and the western city. Twelve additional grounded pole banners reuse the original seventh-inning artwork and clamp mounts.
Four existing city billboard frames now carry the approved campaign
art, fitted without stretching or cropping. Previously, three of the six prints were clustered at
the stadium, and ordinary distance culling made the others easy to miss.

**Kyoto Vision:** press `V` or click the eye button to switch the 3D world to a blue/yellow
approximation of dog colour vision. The preference persists between visits; the HTML HUD
retains its normal colours for readability. This is an artistic approximation, not a precise
simulation of canine perception. Sound, song and pause now have labelled icons and focus feedback.

The cover in `art/kyotokens-agent-cover-clean-v4.png` was edited with the built-in image generator.
The exact edit prompt is saved in `art/campaign/cover-clean-v4-prompt.txt`; the previous covers remain intact.
The cleaned cover removes the coins, ground capsules, inset map, rear Kyoto Agent billboard, two floating blue background props and green ground arrows. Kyoto and both drones remain, including the close Flypod and its blue rotor halo.

Local review scenes: `?scene=agenthoodie&mute=1`, `?scene=japantown&mute=1`, and
`?scene=campaignstadium&mute=1`. Current delivery evidence is recorded in
`art/verification/ptbr-city-20261016/`; the old `flypodcheck` scene is no longer registered.

## Folder map

```
index.html        entry point: markup, styles, and the ordered <script> list
src/              game code, loaded in order (core, world, actors, ui, music,
                  then feat_* feature modules, then main.js)
models/           hand-built low-poly city/character geometry as glTF .json bundles
assets/
  ext/            characters + manifest.json (which models the crowd may use)
  npc/            specific NPC model bundles (dog, worker, skateboarder, ...)
tex/              runtime textures (billboards, murals, magazines, fur, ground detail)
  assets/         Poly Haven-derived ground textures + LICENSES.md and the generator
  assets/src/     unmodified 1K Poly Haven sources (provenance only, not loaded)
photos/           album photos (photos/web/) plus the Alcatraz PNG
art/              CEO portraits and cut-out art, family postcards, sign art
```

## Assets and CDN

Three.js **r128** and the GLTFLoader / SkeletonUtils / BufferGeometryUtils examples load from
`cdn.jsdelivr.net`, and the display fonts (Bangers, Titan One, Nunito) load from Google Fonts.
Everything else — models, textures, photos, art — is a local static file in this repo.

Served assets are cache-busted with a single `?v=` string that matches `K.VER` in `index.html`;
bump both together when changing anything in `src/` or the texture set.
The cover sleeve has a sewn ribbed cuff with the foreleg exposed below it.

## Current release status

The hoodie was rebuilt through Opus 5.5 Medium repair and independent review. It has
fitted sleeves with rib cuffs, a curved sternum and belly hem, a folded shoulder hood,
and drawstrings seated against the chest. The final independent review approved it
at 4/5; minor cuff shading remains from some angles. This release is published as-is
at the user's request and is not a claim that the entire DLC has been visually accepted.

The accepted fast movement and dog rig remain unchanged. Original body geometry is
retained; a projected opaque-clothing stencil hides covered fur while preserving
exposed anatomy. Removing the hoodie restores the original geometry and materials.

### Canine animation attribution and reproduction

The walk/run motion uses selected AI4Animation SIGGRAPH 2018 dog motion-capture data
under **CC BY-NC 4.0**. This is a non-commercial game. Source attribution, selected
BVH takes, hashes and the reproducible authoring pipeline are in
[art/authoring/canine/ATTRIBUTION.md](art/authoring/canine/ATTRIBUTION.md).
The bundled Three.js authoring runtime retains its MIT notice.
