---
name: standardize-react-component
description: Standardize an existing React component to match this codebase's conventions. Use this skill whenever any React component needs to be refactored, cleaned up, or brought in line with project conventions — including components written by a user, another LLM, or an earlier version of yourself.
---

# Overview

This skill refactors an **existing React component** (or a set of them) so it matches the conventions of this codebase, without changing its behavior. It does not create new components — use `create-react-component` for that.

Treat this as a checklist. Go through every section below against the target file(s) and fix any violation found. Do not skip a section because the component "looks fine" — check each rule explicitly.

## Process

1. Read the target component file(s) fully before editing.
2. Identify whether it is a **common** component (reusable, no business logic, lives in `components` or `components/common`) or a **feature** component (specific to one feature/route, lives in `components/<feature>`). If it's miscategorized (e.g. a generic component buried in a feature folder, or a feature-specific component sitting in `common`), move it.
3. Work through the checklist sections in order: Directory & File Placement → Naming → Imports → Types & Props → Common Code Guidelines → Accessibility & SEO → Next.js Specifics → Styling.
4. Preserve existing behavior and props/API surface exactly unless the user explicitly asked for behavior changes. Standardization is structural/stylistic, not functional.
5. If fixing one file surfaces the same violation elsewhere (e.g. a shared constant duplicated in another component), flag it to the user rather than silently expanding scope.

## Directory & File Placement Checklist

1. Routes live in `app`. Everything else React lives in `components`.
2. Shadcn UI components stay in `components/ui`; heavily customized shared components go in `components/common`.
3. Custom hooks live in `hooks`, not inline in the component file.
4. Shared/pure utilities live in `lib/utils`; API clients and request builders live in `lib/api`; app-wide constants (strings, keys, feature flags) live in `lib/constants`.
5. Common constants/utils/api helpers go in a `common/<name>.ts` file inside the respective directory; feature-specific ones go in `<feature>/<name>.ts`.
6. Static assets belong in `public`; global styles/SCSS modules belong in `styles`.
7. Leaf directories under `components`, `hooks`, and `lib` must have an `index.ts` barrel file exporting the module.
8. If the component exceeds ~500 lines or has taken on more than two responsibilities, split it into smaller components/hooks rather than standardizing it in place.

## Naming Conventions Checklist

1. Components, interfaces, types, and enums use `PascalCase`.
2. Variables, functions, hooks, and props use `camelCase`.
3. All file and folder names use `kebab-case` (including the component's own file, e.g. `job-search-bar.tsx`, not `JobSearchBar.tsx`).
4. Constants and enum keys use `CONSTANT_CASE`.

## Import Pattern Checklist

1. Use the `@/*` alias for every import except ones from the same directory or a child directory (those stay relative).
2. Imports must form exactly **three** groups, separated by a single blank line, with no comments between them:
   1. Built-in packages and third-party libraries (React, Next.js, npm packages).
   2. Components.
   3. Everything else — hooks, lib, services, types, constants, styles.
3. Do not add section-header comments (e.g. `// components`) above any group — the grouping itself is the signal.
4. In any `index.ts` barrel, re-export with `export * from "./foo"`, never `export { foo } from "./foo"`.

## Types & Props Checklist

1. Never use `any`. Replace it with a real type, `unknown` + narrowing, or a generic.
2. Component props are defined with an `interface`, not a `type` alias.
3. Before writing a new type, search `lib`/existing components for one that already models this shape and reuse it.
4. Let TypeScript infer return types and simple variable types where inference reads at least as clearly as an explicit annotation — don't add redundant annotations.
5. The component file exports only the component itself. Move any co-located types, constants, or helper values out into the appropriate `lib`/`constants` location and import them back.

## Common Code Guidelines Checklist

1. Prefer shadcn/Radix-based UI primitives over hand-rolled markup wherever an equivalent exists. Reach for raw Radix only when no shadcn component covers the case.
2. Use Tailwind utility classes for styling, not inline styles or CSS-in-JS.
3. No arbitrary Tailwind values — flag and replace things like `text-[32px]`, `z-[100]`, `grid-cols-[1fr_2fr]`, `bg-[#fff]`, `border-[#E5E7EB]`, `rgb(...)`, `hsl(...)` with theme-scale utilities or a design-token class.
4. Remove comments that just restate what the code does. A comment should only remain (or be added) when it explains a non-obvious _why_ — code should otherwise be self-explanatory through naming.
5. Server Component by default — only add `"use client"` if the component genuinely needs interactivity, browser APIs, or hooks that require it. If it was marked client-side out of habit, check whether that's still necessary.

## Accessibility & SEO Checklist

1. Use semantic HTML elements (`nav`, `main`, `section`, `header`, `button`, etc.) instead of generic `div`/`span` where a semantic element fits.
2. Use `aria-*` attributes **or** the `sr-only` class for accessible labeling — never combine both on the same element.
3. Every meaningful interactive element (links, buttons, inputs) has an accessible name.
4. Route-level components (`app/**/page.tsx`) should export or extend Next.js `metadata` for SEO where applicable.

## Next.js Specifics Checklist

1. Internal navigation uses the Next.js `Link` component, never a raw `<a>`.
2. Images use the Next.js `Image` component instead of `<img>` unless there's a documented reason not to, and always include a real (non-empty, unless decorative) `alt` attribute.

## Verification

After editing, confirm:

- Imports still resolve (three groups, correct alias usage).
- No behavior changed — same props in, same rendered output/logic out.
- File/folder was renamed to `kebab-case` if it wasn't already, and all importers of that file were updated.
- Run the project's lint/typecheck if available before reporting the refactor complete.
