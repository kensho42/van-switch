# Van Switch Design

## Summary

Create `van-switch`, a TypeScript VanJS package that exports a `Switch` component. The component is a form-control style switch built on a native checkbox input, with accessible defaults, parent-controllable state, internal event reactions, and CSS-variable based styling for light and dark themes.

## Goals

- Export the component as `Switch`.
- Use TypeScript, CSS, Vite, and VanJS.
- Support native form behavior through a real checkbox input.
- Support controlled state from parent VanJS `State<boolean>`.
- Support uncontrolled use through `defaultChecked`.
- React internally to pointer, keyboard, and label interactions by using native checkbox behavior.
- Ship monochromatic light and dark theme defaults.
- Expose visual configuration through CSS variables.
- Include tests and a small Vite demo.

## Non-Goals

- No custom switch state machine when the browser checkbox behavior already covers it.
- No required design-system colors.
- No framework adapters beyond VanJS.
- No runtime error when accessible labeling is missing; document the requirement instead.

## Public API

```ts
import van from "vanjs-core";
import { Switch } from "van-switch";
import "van-switch/styles.css";

const enabled = van.state(false);

Switch({
  checked: enabled,
  name: "notifications",
  label: "Notifications",
  onChange: (checked, event) => {
    console.log(checked, event);
  },
});
```

```ts
import type { State } from "vanjs-core";

export type SwitchStyle = string | Partial<CSSStyleDeclaration>;

export type SwitchProps = {
  checked?: State<boolean>;
  defaultChecked?: boolean;
  onChange?: (checked: boolean, event: Event) => void;

  label?: string | Node;
  description?: string | Node;

  id?: string;
  name?: string;
  value?: string;
  form?: string;
  disabled?: boolean;
  required?: boolean;
  autofocus?: boolean;

  class?: string;
  className?: string;
  style?: SwitchStyle;

  ariaLabel?: string;
  ariaLabelledBy?: string;
  ariaDescribedBy?: string;
};
```

`checked` is the primary controlled path. If omitted, the component creates internal VanJS state initialized from `defaultChecked ?? false`.

`label` and `description` are optional convenience props. Consumers can also compose labels externally and wire them with `ariaLabel`, `ariaLabelledBy`, or `ariaDescribedBy`.

## DOM Structure

When content is provided, the component returns a wrapping label:

```html
<label class="van-switch">
  <input class="van-switch__input" type="checkbox" role="switch" />
  <span class="van-switch__control" aria-hidden="true">
    <span class="van-switch__thumb"></span>
  </span>
  <span class="van-switch__content">
    <span class="van-switch__label">Notifications</span>
    <span class="van-switch__description" id="...">Email me about updates</span>
  </span>
</label>
```

When no visible content is provided, the component still returns the label root and omits `van-switch__content`. The user must provide `ariaLabel` or `ariaLabelledBy`.

## Behavior

The checkbox input remains focusable and participates in forms. The visual control is driven by input state through selectors and synchronized data attributes.

On input `change`:

1. Read `input.checked`.
2. Update the effective VanJS state.
3. Refresh DOM attributes that are not handled by CSS selectors.
4. Call `onChange?.(checked, event)`.

External parent updates to `props.checked.val` update `input.checked` and visual state. The component uses `van.derive` for this synchronization.

Disabled switches rely on the native `disabled` input behavior. Required switches rely on native constraint validation.

## Accessibility

- Use `<input type="checkbox" role="switch">`.
- Use a wrapping native `<label>` for internal labels.
- Set `aria-describedby` to the generated description id when `description` is rendered.
- Merge explicit `ariaDescribedBy` with the generated description id.
- Support externally composed labels through `ariaLabelledBy`.
- Support icon-only switches through `ariaLabel`.
- The README documents that every switch needs either visible label text, `ariaLabel`, or `ariaLabelledBy`.

## Styling

The package ships `styles.css` and re-exports it as `van-switch/styles.css`. Defaults are monochromatic and support light/dark themes through `@media (prefers-color-scheme: dark)`.

CSS variables:

```css
--van-switch-width
--van-switch-height
--van-switch-padding
--van-switch-thumb-size
--van-switch-radius
--van-switch-thumb-radius

--van-switch-track-off
--van-switch-track-on
--van-switch-track-disabled
--van-switch-thumb
--van-switch-thumb-disabled
--van-switch-text
--van-switch-muted
--van-switch-focus-ring

--van-switch-duration
--van-switch-easing
--van-switch-gap
```

Consumers can override variables on `:root`, a wrapper, or the switch root.

```css
.billing-toggle {
  --van-switch-track-on: #111111;
  --van-switch-radius: 6px;
  --van-switch-thumb-radius: 4px;
}
```

## Package Shape

- `src/index.ts`
- `src/switch.ts`
- `src/types.ts`
- `src/styles.css`
- `tests/switch.test.ts`
- `tests/setup.ts`
- `demo/index.html`
- `demo/src/main.ts`
- `demo/src/styles.css`
- `vite.config.ts`
- `tsconfig.json`
- `biome.json`

Exports:

```json
{
  ".": {
    "types": "./dist/index.d.ts",
    "import": "./dist/index.js"
  },
  "./styles.css": "./dist/styles.css"
}
```

Use current registry versions checked on April 18, 2026:

- `vanjs-core@^1.6.0`
- `vite@^8.0.8`
- `typescript@^6.0.3`
- `vitest@^4.1.4`
- `jsdom@^29.0.2`
- `@biomejs/biome@^2.4.12`
- `@testing-library/dom@^10.4.1`
- `vite-plugin-dts@^4.5.4`

## Testing

Use Vitest with jsdom. Tests cover:

- Controlled state updates when the switch is clicked.
- Parent state changes update the input checked state.
- Uncontrolled `defaultChecked` initializes correctly.
- `onChange` receives `(checked, event)`.
- Form data includes `name=value` only when checked.
- Disabled switch does not change on click.
- Label click toggles the switch.
- Description generates and wires `aria-describedby`.
- Package build emits JavaScript, types, and CSS.

## Demo

The Vite demo shows:

- Controlled switch.
- Uncontrolled switch.
- Disabled switch.
- Required form switch.
- External label composition.
- CSS variable customization.
- Light/dark theme defaults.
