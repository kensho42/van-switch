# Van Switch Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a typed VanJS `Switch` package with native form behavior, controlled/uncontrolled state, CSS-variable theming, tests, and a demo.

**Architecture:** The component is a small wrapper around a native checkbox input with `role="switch"`. `src/switch.ts` owns DOM creation and state synchronization, `src/types.ts` owns the public contract, and `src/styles.css` owns all visual customization through CSS variables.

**Tech Stack:** TypeScript 6, Vite 8, VanJS 1.6, Vitest 4, jsdom 29, Biome 2.

---

### File Structure

- Create `package.json`: package metadata, exports, scripts, latest dependency ranges.
- Create `tsconfig.json`: strict TypeScript settings for source, tests, and demo.
- Create `vite.config.ts`: library build, copied CSS asset, Vitest jsdom config, declaration output.
- Create `biome.json`: formatting and linting config.
- Create `src/types.ts`: `SwitchProps` and style prop types.
- Create `src/switch.ts`: component implementation.
- Create `src/index.ts`: CSS import plus public exports.
- Create `src/styles.css`: light/dark monochrome switch styles and variables.
- Create `tests/setup.ts`: jsdom cleanup.
- Create `tests/switch.test.ts`: behavior tests written before implementation.
- Create `demo/index.html`, `demo/src/main.ts`, and `demo/src/styles.css`: Vite demo.
- Create `README.md`: install, usage, styling, accessibility, and API docs.
- Create `.gitignore`: ignores dependencies and build output.

### Task 1: Project Scaffold and Failing Tests

- [ ] **Step 1: Add package/config files**

Create package and tool configuration so Vitest can run.

- [ ] **Step 2: Write failing behavior tests**

Add `tests/switch.test.ts` covering controlled state, parent updates, uncontrolled state, callback, forms, disabled behavior, label click, and descriptions.

- [ ] **Step 3: Run tests to verify RED**

Run `bun run test`. Expected: fail because `src/index.ts` does not exist or does not export `Switch`.

### Task 2: Minimal Component Implementation

- [ ] **Step 1: Implement public types**

Add `src/types.ts` with `SwitchProps`.

- [ ] **Step 2: Implement `Switch`**

Add `src/switch.ts` using native checkbox behavior and VanJS state synchronization.

- [ ] **Step 3: Export API**

Add `src/index.ts` exporting `Switch` and types.

- [ ] **Step 4: Run tests to verify GREEN**

Run `bun run test`. Expected: all switch behavior tests pass.

### Task 3: Styling, Demo, and Docs

- [ ] **Step 1: Add CSS variables and themes**

Add `src/styles.css` with monochrome light/dark defaults and stable classes.

- [ ] **Step 2: Add demo app**

Add a Vite demo showing controlled, uncontrolled, disabled, required, externally labeled, and customized switches.

- [ ] **Step 3: Add README**

Document install, imports, controlled/uncontrolled examples, CSS variables, form behavior, and accessibility requirements.

- [ ] **Step 4: Run full verification**

Run `bun run check` and `bun run build`. Expected: lint, typecheck, tests, and library/demo build pass.

### Self-Review

- Spec coverage: package API, controlled/uncontrolled state, native form behavior, light/dark CSS variables, tests, and demo are mapped to tasks.
- Placeholder scan: no TBD/TODO/fill-later instructions.
- Type consistency: the plan uses `Switch`, `SwitchProps`, `checked`, `defaultChecked`, and `onChange` consistently with the approved spec.
