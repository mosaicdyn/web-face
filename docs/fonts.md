# Self-hosted fonts

Retrieved 2026-11-29 from official Google Fonts. These are unmodified WOFF2 files: Archivo Black regular 400 and variable Manrope 400–800, matching the website's existing requested families and weights (400, 500, 600, 700, 800). Latin and Latin Extended subsets are retained; no font runtime package or external CSS request is required.

## Integration

Import `src/assets/fonts/font-faces.css` once from the global stylesheet or document layout. Relative WOFF2 URLs allow Astro/Vite to fingerprint and emit the assets. Preserve the existing `--font-display` and `--font-body` tokens. All faces use `font-display: swap` and the official subset unicode ranges, so the browser loads only needed subsets. If preloading, preload only the Latin Archivo Black and Manrope files used above the fold, using their build-resolved URLs and `type="font/woff2" crossorigin`.

The supplied CSS contains four `@font-face` declarations. Archivo Black uses `font-weight: 400`; both Manrope subsets use `font-weight: 400 800`. No synthesized intermediate files or conversion tools were used.

## Sources and sizes

Official stylesheet request:

`https://fonts.googleapis.com/css2?family=Archivo+Black&family=Manrope:wght@400..800&display=swap`

| Local path under `src/assets/fonts/`               | Weight  |  Bytes | Official source                                                                                               |
| -------------------------------------------------- | ------- | -----: | ------------------------------------------------------------------------------------------------------------- |
| `archivo-black/archivo-black-latin-400.woff2`      | 400     | 18,604 | [Google Fonts WOFF2 v23](https://fonts.gstatic.com/s/archivoblack/v23/HTxqL289NzCGg4MzN6KJ7eW6CYyF_g.woff2)   |
| `archivo-black/archivo-black-latin-ext-400.woff2`  | 400     | 14,332 | [Google Fonts WOFF2 v23](https://fonts.gstatic.com/s/archivoblack/v23/HTxqL289NzCGg4MzN6KJ7eW6CYKF_i7y.woff2) |
| `manrope/manrope-latin-variable-400-800.woff2`     | 400–800 | 24,532 | [Google Fonts WOFF2 v23](https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggexSg.woff2)                |
| `manrope/manrope-latin-ext-variable-400-800.woff2` | 400–800 | 15,160 | [Google Fonts WOFF2 v23](https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggmxSuXd.woff2)              |

Total WOFF2 payload across both subsets and families: **72,628 bytes**. English pages ordinarily need the two Latin files, totaling **43,136 bytes**.

## Licenses

Full unmodified SIL Open Font License 1.1 notices are included beside each family:

- `archivo-black/OFL.txt` from [google/fonts Archivo Black](https://github.com/google/fonts/blob/main/ofl/archivoblack/OFL.txt), copyright 2017 The Archivo Black Project Authors.
- `manrope/OFL.txt` from [google/fonts Manrope](https://github.com/google/fonts/blob/main/ofl/manrope/OFL.txt), copyright 2018 The Manrope Project Authors.

License files must remain with redistributed font software. A production artifact should retain the license notices, for example in a public font-license directory or its third-party notices bundle.

## Integrity and verification

The downloaded files were identified as WOFF2 by the local `file` utility, and weights/subsets were verified against the official returned CSS. No browser rendering comparison was performed in this isolated workstream; the coordinator owns final typography/visual QA.

| File                            | SHA256                                                             |
| ------------------------------- | ------------------------------------------------------------------ |
| Archivo Black Latin             | `25f33e61cf995abd6be62931cf03bf427286259177b43618cc410ee0157cfd30` |
| Archivo Black Latin Extended    | `a69dfe4ff8ea7fd225bc3c1fe703866e9ec308024bbac1b27cd76cc63f5e3e54` |
| Manrope Latin variable          | `8c2def024c1bf31aacf3624ae3c4d701269b4ec3dc765c04830839f0d36b2d9e` |
| Manrope Latin Extended variable | `2f7335119075b2079f1d882530bbc18728461612bf90743203d73a74a48f4d9b` |
| Archivo Black OFL               | `3173acd82f8c6159b5b1037b539fcbd4edff68e65c2ea8b9412b5a5ca97b08ff` |
| Manrope OFL                     | `58172e0c0fac2cda8a37b348164bb55e44b0e69051e557e92b1d3f6910141f7b` |

## Ukrainian coverage — 2026-12-10

Added the official Manrope v23 variable Cyrillic subset, weight 400–800: [Google Fonts source](https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggOxSvfedN62Zw.woff2). The unmodified local `manrope/manrope-cyrillic-variable-400-800.woff2` is 14,368 bytes, SHA-256 `93bef303b8220d2f59dbe8db119891c9f38d94f48a26d373c28256fb2b50cba7`. It uses the same family/license and is self-hosted; there is no runtime Google Fonts request.

Its official unicode range includes Ukrainian Є/І/Ї/Ґ and both letter cases (`U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`). The five font faces now total 86,996 bytes across all subsets. Latin-only visitors do not request the Cyrillic file. Archivo Black has no Cyrillic face, so Ukrainian display text uses Manrope at weight 800 consistently across both Cyrillic and Latin words in a heading. Body text keeps the existing Manrope weights. Other locales retain Archivo Black display typography. Browser/font-load and visual evidence belongs in the localization verification record.
