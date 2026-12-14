# MagicDB Frontend Coding Rules & Architecture Guide

> Mandatory rules for every developer and AI agent working on `MagicOnline-Web`.
> Enforces component uniformity, visual consistency, zero backend coupling, and mobile-first smoothness.

---

## 1. Architecture & Layer Boundaries
1. **Strict SPA — Zero Backend:** All data is static (`public/data/drops.json`) and processed client-side by the Rust WebAssembly engine (`rust-core/` → `src/wasm/`). Never introduce server APIs or dynamic server routes.
2. **Directory Responsibility:**
   - `src/styles/tokens.css` — Single source of truth for colors, surfaces, borders, rarity tokens, radii, and shadows (`data-theme="night"` default + `data-theme="light"`).
   - `src/components/ui/` — Stateless, reusable design-system primitives (`SectionCard`, `RarityPill`, `ModeBadge`, `ItemAvatar`, `SearchInput`, `SegmentedToggle`).
   - `src/components/layout/` — App shell only (`TopBar`, `Sidebar`).
   - `src/components/drops/` — Feature components composed strictly from `ui/` primitives.
   - `src/pages/` — Top-level views coordinating state with `src/engine/wasmBridge.ts`.
   - `src/engine/` — Thin typed adapter over Rust WASM exports. Heavy filtering, sorting, and search ranking MUST live in `rust-core/src/lib.rs`, never duplicated inside React components.
   - `src/i18n/` — Centralized `EN` / `VI` translations.

## 2. Design Token & Styling Discipline
1. **NO Hardcoded Colors in TSX:** Never write raw hex (`#16161d`, `#cd8de2`) or arbitrary Tailwind palette colors (`bg-purple-500`, `text-gray-400`) inside `.tsx` files. ALWAYS use semantic CSS token classes (`bg-canvas`, `bg-surface`, `border-border`, `text-text-primary`, `text-text-secondary`, `bg-accent`, `text-rarity-6`, etc.).
2. **NO Inline `style={{ ... }}` for Visual Styling:** Inline styles are forbidden except for genuinely dynamic computed geometry (e.g. virtual scroll offset or progress width).
3. **Uniform Card & Surface Language:** Every major panel MUST use `<SectionCard>` with its attached top-left tab label (`stardb.gg` visual grammar) — never hand-roll ad-hoc wrapper `<div>` cards with mismatched padding or border radius.
4. **Uniform Interactive States:** All clickable cards, pills, and buttons must share consistent `transition-colors duration-150`, focus-visible ring (`focus-visible:outline-2 focus-visible:outline-accent`), and minimum `40px` touch target height on mobile.
5. **Zero Layout Shift Everywhere (CLS = 0):**
   - Collapsible icon rails and hover-expanding menus MUST lock fixed row heights (`h-* shrink-0`) and `whitespace-nowrap overflow-hidden`.
   - Modals, drawers, and mobile bottom sheets MUST use a fixed viewport height (`h-[85dvh] md:h-dvh`) rather than auto-shrinking `max-h-*` when inner accordions expand or collapse.
   - Always apply `scrollbar-gutter: stable` on `html` and scrollable containers, lock `min-w-*` on stateful buttons/dropdowns (`Copy` / `Copied!`, sort select, locale pill), and avoid hover vertical transforms (`translate-y-*`) on dense grids.
6. **No Raw Native `<select>` for Themed Controls:** Always use the shared `<SelectDropdown>` primitive in `src/components/ui/SelectDropdown.tsx` instead of native `<select>` to guarantee identical vertical alignment, typography, and dark/light theming across all browsers and OSes.
7. **Strict Modal Focus & Scroll Lock:** Every detail modal/drawer MUST lock background page scrolling (`html`/`body` overflow hidden + `touch-none` backdrop + `overscroll-contain` on inner scroll areas) and close ONLY via its explicit Close button (no accidental backdrop-click dismissal).
8. **Sort & Filter Structural Consistency:** Switching a sort mode or filter (e.g. Combat Power ↔ Level ↔ VIP) MUST keep the exact same page structure, section hierarchy, and card/row template — NEVER hide or swap out major layout blocks (such as collapsing a Podium into a flat list) when the user only changes sort order. Only an explicit View Mode toggle (e.g. Grid ↔ List) may change layout templates. Controls that affect the entire page (such as global Sort) MUST sit above every section they affect.
9. **No Filler Stat Cards & Real Resource Assets:** Never pad calculators or panels with trivial derived metrics (`Total Steps`, `Levels Gained`, `EXP / Level`, etc.) or redundant top summary cards above breakdown tables — put totals cleanly in the table's `<tfoot>` row. Always use real stock game asset icons (`public/assets/calc/*.webp`) for in-game resources (Gold, Evolution Crystal, Refining Stone, Magic Stone, Guild Contribution/Fund, Skills/Talents) instead of generic Lucide icons. Keep in-game currency & material names in English (`Gold`, `Evolution Crystal`, `Refining Stone`, `Magic Stone`, `Guild Contribution`, `Guild Fund`) across ALL locales (including `vi`). Never use raw unstyled browser `<input type="number">` spinners — always use the shared `<NumberStepper>` primitive with exact in-game `min`/`max` clamping.

## 3. Component Quality & Anti-Spaghetti Rules
1. **Max Component Length:** Keep every React component file under **220 lines**. Extract cohesive subcomponents before a file grows monolithic.
2. **Strict TypeScript:** `strict: true`, `noImplicitAny: true`, `noUnusedLocals: true`. Ban `any` — use explicit interfaces in `src/types/`.
3. **Zero Hardcoded UI Strings & No Dev Jargon for Users:** Every visible label, placeholder, aria-label, and toast message MUST go through `useI18n()` (`t('key')`) with complete entries in both `en` and `vi`. Never expose internal engineering terms (`WASM`, `Rust`, `backend`, `SPA`, query ms, etc.) in user-facing UI, loading screens, footers, or release notes.
4. **Asset Integrity:** All images in `public/assets/` MUST be 100% original stock game assets (never custom user skins), optimized as WebP with `loading="lazy"` and explicit `width`/`height` to prevent Cumulative Layout Shift (CLS = 0).

## 4. Performance & Mobile-First Rules
1. **Mobile-First Breakpoints:** Design for `360px–430px` first, then enhance with `sm:` (`640px`), `md:` (`768px`), `lg:` (`1024px`), `xl:` (`1280px`). Zero horizontal overflow (`overflow-x-clip`) at `360px`.
2. **Rust WASM Fast Path:** Search, multi-facet filtering, and sorting execute in Rust WASM (`DropEngine`) over pre-indexed arrays so keystrokes stay < 1 ms even on low-end phones.
3. **Memoized Rendering:** Wrap list/grid item cards in `React.memo`, keep filter handlers stable with `useCallback`, and debounce/transition non-urgent renders via React `useDeferredValue`.
4. **GitHub Pages Static Compatibility:** Always configure Vite `base: './'` and Hash/SPA routing so builds work identically at `https://<user>.github.io/<repo>/` or a custom domain without server rewrites.
