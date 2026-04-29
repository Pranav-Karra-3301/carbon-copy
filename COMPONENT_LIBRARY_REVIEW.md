# Carbon Copy component library readiness review

## Scope and intent
- Goal: identify everything that must change, improve, or be added to make this a production-grade, customizable component library (Shadcn-level flexibility) while preserving the current vintage style and fonts.
- Emphasis: usability, customization, API consistency, accessibility, packaging, docs, and UI/UX polish inspired by SCRL / sacred.computer.

## P0 blockers (must fix before real-world use)
- CSS modules are not wired in the library build. In `dist/index.mjs` every CSS module import compiles to an empty object (example: `var FormField_default = {}`), so class names are never applied and components render unstyled. Fix `tsup` to process CSS modules or switch to global CSS with stable class names. Without this, the library is functionally broken.
- Base theme variables are not shipped. `@prnv/carbon-copy/styles.css` currently only contains component CSS (from `dist/index.css`) and does not include the root token variables defined in `src/styles/vintage-base.css` or `src/app/globals.css`. Components rely on these CSS variables, so theming and even defaults do not load in consumer apps.
- Theme API variables do not match component CSS variables. `src/lib/theme/index.ts` generates `--cc-color-*` variables, but components reference `--cc-text-*`, `--cc-border-*`, `--cc-bg-*`, etc. The theme API does not affect actual styles.
- Dependency layout is unsafe for a library. `react` and `react-dom` appear in both `dependencies` and `peerDependencies` (`package.json`), which can produce duplicate React copies in consumers. They should be peerDependencies and devDependencies only.
- Font licensing and bundling are unclear. `BerkeleyMonoTrial-Regular.ttf` appears in the repo and is referenced in `src/app/globals.css`. Trial fonts should not be redistributed in production builds. This must be clarified or replaced with licensed/OSS alternatives and documented installation steps.

## System-wide design and token alignment
- Unify tokens into a single source of truth. Currently tokens live in `src/lib/tokens/*`, CSS variables live in `src/styles/vintage-base.css`, and theme variables live in `src/lib/theme/index.ts` with different names. Pick a canonical token map (JS + CSS) and generate both from the same definitions.
- Standardize CSS variable naming. Choose one naming scheme (example: `--cc-color-ink`, `--cc-color-paper`, `--cc-border-primary`, `--cc-font-typewriter`, `--cc-spacing-sm`) and update all component CSS modules to reference only those variables. Avoid hard-coded hex values for anything theme-related.
- Add component-level tokens. Provide per-component variables for fine-grain overrides (example: `--cc-form-field-border`, `--cc-checkbox-size`, `--cc-table-row-highlight`) so consumers can tweak a component without overwriting entire CSS.
- Provide theme scoping. Support a root theme (`:root`) and scoped themes via a wrapper class or `data-cc-theme` attribute, so multiple themes can coexist on the same page.
- Define a density and scale system. Add top-level tokens for `density` (compact, default, spacious) and `scale` (xs-xl) that can be applied globally to all components.

## Component API and architecture (Shadcn-level flexibility)
- Forward refs everywhere and accept native HTML props. Many components do not spread `...props` or allow `id`, `style`, `data-*`, etc. Align with the CONTRIBUTING promise ("Support all standard HTML attributes") and standardize on `ComponentPropsWithoutRef` for wrappers.
- Standardize prop names and semantics. Variants use inconsistent naming (`variant`, `border`, `background`, `size`, `weight`, `transform`, etc.) and differ by component. Define global conventions for:
  - `variant`: visual style
  - `size`: typography + spacing scale
  - `tone` or `color`: semantic color intent
  - `density`: compact/normal/relaxed
  - `radius`: corner rounding
- Add slot/className overrides per sub-part. Shadcn-level customization needs `classNames` or `slotProps` for label/input/helper, not just root `className`. This avoids forking CSS modules for small tweaks.
- Add `asChild` or `as` patterns where useful (headers, wrappers) to allow rendering semantic elements without re-styling.
- Ensure all interactive components expose controlled and uncontrolled modes (`value`/`defaultValue`, `open`/`defaultOpen`, etc.) and callback hooks (example: `FormSection` needs `collapsed` and `onCollapsedChange`).

## Component coverage gaps (minimum set for a usable library)
Form primitives (must-have)
- Button (primary/secondary/ghost), LinkButton
- Input, Textarea, Select, Combobox, DateField, NumberField
- RadioGroup + Radio, Switch/Toggle, Checkbox (already exists)
- Label, HelpText, ErrorText, RequiredIndicator
- Fieldset + Legend, FormRow, FormGroup
Layout and structure
- Card/Sheet (paper surface), Divider/Rule, Stack/Inline, Spacer
- Tabs, Accordion, Callout/Notice, Badge/Tag
Data display and tables
- DefinitionList, KeyValue list, EmptyState
- Table (sortable headers, sticky headers, row density)
Vintage-specific elements (to keep the style)
- Stamp/Seal, Barcode, Scribble, PaperClip/Staple, Ruler/Scale, Highlight/Marker

## Accessibility and interaction quality
- Add focus-visible styling to all interactive controls. Buttons used as checkboxes in `OptionRow` and `CodeTableRow` currently have no focus styles.
- Replace custom checkbox buttons with actual `<input type="checkbox">` or reuse the `Checkbox` component for proper form semantics and keyboard behavior.
- Provide `aria-invalid`, `aria-errormessage`, and `aria-describedby` conventions for fields and errors across components.
- Ensure `SectionHeader` and `FormSection` headers support `aria-controls` to connect header toggles to content.
- Add `prefers-reduced-motion` and `prefers-contrast` overrides for patterns, shadows, and focus rings.
- Add disabled and read-only styling parity across all form elements.
- Ensure SVG icons (like `DirectionalArrow`) can be marked decorative via `aria-hidden` when appropriate.

## UI and UX improvements (SCRL / sacred.computer inspired)
Visual language and layout
- Create a `Sheet`/`Paper` layout system that includes a subtle noise texture, slightly irregular edges, and a clear content grid (inspired by scanned documents).
- Introduce a `GridOverlay` or `Ruler` utility that can be toggled to reinforce the editorial grid while keeping actual inputs readable.
- Add "stamp" and "annotation" layers (short labels, rubber-stamp badges, handwritten notes) as optional overlays on sections.
- Use stronger typographic hierarchy: large page labels, micro-annotations, and a clear cadence between headings, subheads, and dense text rows.
Interaction and narrative
- Add a "document flow" navigation pattern (section index, anchor links) for long forms and data sheets.
- Include micro-interactions that feel analog (stamp pop-in, ink highlight on focus, subtle misregistration on hover), with reduced-motion fallbacks.
- Make error, success, and system states feel authentic (red stamp, crosshatch overlay, yellow highlight).
Component UI tweaks
- Introduce "ink bleeding" or slight blur in a controlled, optional way for special callouts or stamps.
- Provide "pre-printed form" placeholders (light ink) that remain accessible and can be replaced with actual values.

## Documentation and developer experience
- Build a comprehensive API reference for every component with props tables, interactive examples, and "anatomy" diagrams.
- Add "recipes" (order form, data sheet, invoice, shipping label) with complete component compositions.
- Provide theming docs that reflect the real CSS variables actually used by components.
- Add a "design tokens" page with a full list of color, type, spacing, border, and state tokens.
- Add a "migration / customization" guide for overriding styles without forking (slotProps, CSS vars, data attributes).
- Include a per-component accessibility section (keyboard, ARIA, focus).

## Packaging and distribution improvements
- Configure `tsup` to compile CSS modules into usable class maps (or switch to non-module CSS). Verify the runtime output applies classes correctly.
- Ship a dedicated `base.css` (tokens + resets + font stacks) alongside `styles.css`, and document required imports.
- Export tokens and theme utilities as stable entrypoints (example: `@prnv/carbon-copy/tokens`, `@prnv/carbon-copy/theme`), and ensure they map to real CSS variables.
- Clean up naming inconsistencies (`@prnv/carbon-copy` vs `@pranav-karra/carbon-copy`) to avoid user confusion.
- Remove `dist` from the repo or mark it as generated to avoid consumers relying on stale build artifacts.
- Add a minimal `postbuild` step to copy fonts and static assets into `dist` if you choose to distribute them.

## Testing and quality gates
- Add unit tests for core interaction (FormField, Checkbox, FormSection collapse).
- Add visual regression tests for key layouts (tables, dense grids, headers).
- Add accessibility tests (axe) and keyboard navigation tests.
- Add a "kitchen sink" page in docs that renders every component with every variant (good for screenshot diffing).

## Suggested implementation order (high signal, low churn)
1) Fix CSS module build so components render with class names. Validate by consuming the package in a clean Next or Vite app.
2) Ship base tokens and unify theme variable names across JS and CSS.
3) Standardize component props and add `...props`, `ref`, and slot customization.
4) Fill in essential form primitives (Button, Input, Select, RadioGroup, Switch, Textarea).
5) Expand docs and add tests.

## Summary
The visual language is strong, but the library is not yet usable as a package. The top priorities are: fix CSS module bundling, ship base tokens, and align the theme API with actual CSS variables. After that, standardize component APIs, add missing primitives, and ship documentation and testing infrastructure. With those in place, the SCRL-inspired aesthetic can be expanded into a production-grade, customizable system without losing the vintage identity.
