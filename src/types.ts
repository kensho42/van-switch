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
