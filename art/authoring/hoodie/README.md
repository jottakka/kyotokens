# Kyoto hoodie authoring

The production asset is the embedded `DATA` in `src/feat_hoodie.js`. The game does not load these authoring inputs or Python scripts.

The current garment extends the torso, curves the waist hem, and keeps the original sleeve openings, hood, chest emblem, cords, and sleeve patch. A restrained cotton weave and sewn edge details improve material readability. The original dog asset, animations, and game movement code are unchanged.

The equipped body uses an ordered subset of the original triangles. Covered fur is fitted under the cloth and takes matching cloth skin weights. The original geometry and materials are restored when the hoodie is removed. There is no stencil masking.

## Rebuild

Python 3, NumPy, and SciPy are required. From the project root:

```sh
python3 art/authoring/hoodie/extend_torso.py
node art/authoring/hoodie/clip_verify.cjs
```

The immutable compressed baseline, original model decoder, and 48 pose samples are included here. `extend_torso.py` reshapes the torso and central underside, then invokes:

- `fit_waist_band.py`: fits the newly covered waist to the actual cloth surface and transfers barycentric skin weights.
- `fit_cuff_bands.py`: fits each inner sleeve throat using its actual opening, anatomical ownership, and the union of original and previously fitted coverage. It then applies affine skinning constraints from the recorded poses.

The pose constraints are a fitting aid, not a complete collision guarantee. Some local attachment planes conflict across poses. Actual native images and gameplay remain required for acceptance.

## Evidence

`art/verification/quality-rework-20261014/` keeps compact final native interaction/movement checks, screenshots, and independent visual findings. Full intermediate captures and deployment packages are archived locally outside this repository; see progress.md. Regeneration was compared byte for byte with the frozen production asset. The preservation verifier checks original attributes, retained face ordering, normalized finite weights, matching colored-fur topology, and exact equip/unequip restoration.
