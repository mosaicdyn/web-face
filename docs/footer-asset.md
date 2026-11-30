# Footer text removal asset

## Source and output

- Source: `assets/img/footer-3.webp` at `e3b60d1edce587a53a07e861c47f5dae08071d06`, 1440 × 1049 pixels. The source is unchanged.
- Generator master: 1470 × 1070 PNG, 1,849,085 bytes; retained in the generator output below.
- Project source: `src/assets/scenes/footer/footer-lit-clean.webp`, 1470 × 1070, 127,546 bytes. PNG was encoded to WebP for delivery without a further semantic image edit. `prepare-assets` emits the stable public path `/assets/img/footer-lit-clean.webp`.
- Method: built-in `image_gen` edit, 2026-11-29; no API/CLI fallback or Python image editing.
- Generator output identity: `exec-8428ea27-8979-4e73-b1d3-93c73a6b919e`. The retained repository asset above is the publishing source; the workstation master is not required to build.

## Review

The small four-line paragraph is removed and the concrete texture is continuous. The wall, graffiti, lamp, light, car, pavement and composition remain visually close to the original. The generator returned a slightly different resolution, sharpened wall texture and small changes to logo edges and wheel details. This is not pixel-identical outside the intended paragraph area.

The implementation uses only the generated clean paragraph region as an aligned, feathered mask layer over the original. Original pixels outside that region remain unchanged. The paragraph renders as semantic HTML; desktop/mobile variants are mutually exclusive. The full 1.85 MB PNG is not shipped. The original three footer scenes and protected QR remain unchanged.

## Prompt

> Use case: precise-object-edit. Asset type: existing RushB website footer artwork, edit target is the attached original 1440 by 1049 image. Remove ONLY the four small green lines of descriptive paragraph beneath the large RUSH B wall graffiti, approximately x=460..980 and y=670..760. Inpaint that tiny paragraph area as natural matching dark rough concrete wall, keeping its lighting and surface texture seamless. Preserve the exact original scene, composition, aspect ratio, crop, camera, palette, illumination, lamp, light beam, chicken graffiti, the large RUSH B logo and its exact lettering, car and pavement. Do not redraw, move, sharpen or alter any other element. Do not add any text or objects. Keep the large RUSH B graffiti text unchanged. Return the same complete artwork with only the small paragraph removed, ready for separate HTML text overlay. Preserve original image dimensions if possible.
