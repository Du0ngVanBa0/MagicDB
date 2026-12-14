---
description: Strict Frontend architecture, design tokens, i18n, and Rust WASM rules for MagicOnline-Web
globs: ["**/*.ts", "**/*.tsx", "**/*.css", "rust-core/**/*.rs"]
---

# MagicOnline-Web Frontend Rules

1. **Follow `FRONTEND_RULES.md` strictly** for every edit in `MagicOnline-Web/`.
2. **Never hardcode raw hex colors or arbitrary Tailwind colors** (`bg-slate-*`, `text-gray-*`, `#...`) in `.tsx` components — always use semantic theme classes backed by `src/styles/tokens.css` (`bg-canvas`, `bg-surface`, `bg-surface-elevated`, `border-border`, `border-border-hover`, `text-text-primary`, `text-text-secondary`, `bg-accent`, `text-text-inverse`, `rarity-*`).
3. **Reuse primitives from `src/components/ui/`** (`SectionCard`, `RarityPill`, `ModeBadge`, `ItemAvatar`, `SearchInput`, `SegmentedToggle`). Never duplicate card shells or filter pills inline.
4. **Bilingual EN/VI mandatory:** Every user-facing string MUST be added to both `en` and `vi` in `src/i18n/translations.ts` and accessed via `useI18n()`.
5. **Rust WASM owns search/filter/sort logic:** Keep `rust-core/src/lib.rs` as the single filtering/ranking engine; React components only dispatch query state and render results.
6. **Zero Backend & Stock Assets Only:** Never add backend calls. All images under `public/assets/` must remain original stock game assets in WebP/PNG format.
7. **Zero Layout Shift (CLS = 0) & Custom Primitives:** Lock fixed heights on modals/bottom sheets (`h-[85dvh] md:h-dvh`), apply `scrollbar-gutter: stable`, lock `min-w-*` on stateful buttons/dropdowns, avoid hover `translate-y`, and use `<SelectDropdown>` instead of raw `<select>`.
8. **Keep components under 220 lines**, strictly typed (no `any`), and verified at both desktop (`1366px`) and mobile (`390px`) with zero horizontal overflow.
9. **Sort & Filter UI/UX Consistency:** Changing a sort mode or filter MUST preserve the exact same page layout, sections, and card/row template (never hide a Podium or swap templates on sort change); only an explicit View Mode toggle may switch layouts. Global sort/filter controls must be placed above all sections they affect.
10. **No Filler Metrics, Table Footer Totals & Stock In-Game Material Names:** Never render redundant top summary cards or filler metrics (`Total Steps`, `Levels Gained`, `EXP / Level`) — place totals cleanly in table `<tfoot>` rows. Use real stock game icons (`public/assets/calc/*.webp`) and keep in-game material/currency names in English (`Gold`, `Evolution Crystal`, `Refining Stone`, `Magic Stone`, `Guild Contribution`, `Guild Fund`) even in `vi`. Use `<NumberStepper>` (never raw `<input type="number">`) and render readable labels on every toggle.
