# AGENTS.md

## Project

This directory contains an editable SVG legend library for custom keyboard keycaps.

Primary output:

- `keyboard-legends.svg`
- `keycap-set.svg`
- `keycap-set-lowercase.svg`
- `keycap-set-uppercase.svg`

Source/generator:

- `generate-keyboard-legends.js`
- `generate-keycap-set.js`

Documentation:

- `README.md`
- `ONSHAPE.md`
- `THIRD_PARTY_NOTICES.md`

## Working Rules

- Treat `keyboard-legends.svg` as generated output.
- Treat `keycap-set.svg`, `keycap-set-lowercase.svg`, and `keycap-set-uppercase.svg` as generated output.
- Edit legend content, layout constants, font choices, and icon paths in `generate-keyboard-legends.js`.
- Edit the reference-image key layout in `generate-keycap-set.js`.
- After changing the generator, run:

```powershell
node .\generate-keyboard-legends.js
node .\generate-keycap-set.js
```

- Keep the SVG files UTF-8 encoded. `keyboard-legends.svg` includes uppercase Latin, lowercase Latin, punctuation/operators, modifiers/core keys, and arrow/keyboard symbols. `keycap-set-lowercase.svg` and `keycap-set-uppercase.svg` separate alphabet keycap variants.
- Keep dimensions in millimeters unless there is a specific reason to change the workflow.
- Use `1u = 18mm` as the default keycap placement reference.
- Do not remove `#guides` from the generated source SVG. Users can hide or delete that layer when preparing final production output.
- For Onshape workflows, treat SVG as the editable source and DXF/DWG as the preferred sketch-import format.

## Design Direction

- The visual style should stay compact, cool, and keyboard-focused.
- The main font stack should keep `Bahnschrift` first because it is available on Windows and gives the set a condensed cyber-style look.
- Prefer clean, font-independent SVG paths for common system/media icons when practical.
- If adding Onshape-specific exports, keep one legend per file and preserve mm units.
- The keycap-set SVGs use embedded Phosphor Icons SVG paths for modifier/arrow/keyboard symbols. Keep symbols on Phosphor paths unless the user asks for font glyphs.

## Validation

Before finishing changes:

1. Regenerate `keyboard-legends.svg`.
2. Parse the SVG as UTF-8 XML if possible.
3. Check that lowercase and uppercase keycap-set SVGs differ only in alphabet letter case and headings.
4. If a local renderer is available, preview the SVG and confirm section labels do not overlap legend cells.
5. If changing Onshape guidance, verify it against current Onshape help before finalizing.

PowerShell XML check:

```powershell
$xml = [xml](Get-Content -Raw -Encoding UTF8 -LiteralPath .\keyboard-legends.svg)
$xml.svg.width
$xml.svg.height
```

Alphabet variant spot check:

```powershell
Select-String -Path .\keycap-set-lowercase.svg -Encoding UTF8 -Pattern 'data-label="a"|data-label="z"'
Select-String -Path .\keycap-set-uppercase.svg -Encoding UTF8 -Pattern 'data-label="A"|data-label="Z"'
```

## Git Hygiene

- Do not commit generated previews or temporary screenshots.
- Keep changes scoped to this SVG library unless the user asks for broader firmware or keymap changes.
