import type { Props } from "vanjs-core";
import van from "vanjs-core";

import type { SwitchProps, SwitchStyle } from "./types";

const { input, label, span } = van.tags;

let nextId = 0;

const makeId = (prefix: string) => {
  nextId += 1;
  return `${prefix}-${nextId}`;
};

const appendOptionalChild = (parent: HTMLElement, child?: string | Node) => {
  if (child === undefined) {
    return;
  }

  parent.append(child);
};

const applyStyle = (element: HTMLElement, style?: SwitchStyle) => {
  if (!style) {
    return;
  }

  if (typeof style === "string") {
    element.setAttribute("style", style);
    return;
  }

  Object.assign(element.style, style);
};

const joinTokens = (...tokens: Array<string | undefined>) =>
  tokens.filter(Boolean).join(" ") || undefined;

const setOptionalAttribute = (
  attributes: Record<string, unknown>,
  name: string,
  value?: string | boolean,
) => {
  if (value === undefined || value === false) {
    return;
  }

  if (value === true) {
    attributes[name] = "";
    return;
  }

  if (value) {
    attributes[name] = value;
  }
};

export const Switch = (props: SwitchProps = {}): HTMLLabelElement => {
  const checked = props.checked ?? van.state(props.defaultChecked ?? false);
  const switchId = props.id ?? makeId("van-switch");
  const labelId =
    props.label && !props.ariaLabel && !props.ariaLabelledBy
      ? makeId("van-switch-label")
      : undefined;
  const descriptionId = props.description
    ? makeId("van-switch-description")
    : undefined;
  const describedBy = joinTokens(props.ariaDescribedBy, descriptionId);

  const rootClass = joinTokens(
    "van-switch",
    props.class,
    props.className,
  ) as string;

  const rootAttributes: Props = {
    class: rootClass,
    "data-checked": () => String(checked.val),
    onclick: (event: MouseEvent) => {
      event.stopPropagation();
    },
  };
  setOptionalAttribute(rootAttributes, "data-disabled", props.disabled);

  const root = label(rootAttributes);
  applyStyle(root, props.style);

  const inputAttributes: Props = {
    id: switchId,
    class: "van-switch__input",
    type: "checkbox",
    role: "switch",
    checked: () => checked.val,
    value: props.value ?? "on",
    onclick: (event: MouseEvent) => {
      event.stopPropagation();
    },
    oninput: (event: Event) => {
      event.stopPropagation();
    },
    onchange: (event: Event) => {
      event.stopPropagation();

      if (props.disabled) {
        controlInput.checked = checked.val;
        return;
      }

      const nextChecked = controlInput.checked;
      checked.val = nextChecked;
      props.onChange?.(nextChecked, event);
    },
  };

  setOptionalAttribute(inputAttributes, "name", props.name);
  setOptionalAttribute(inputAttributes, "form", props.form);
  setOptionalAttribute(inputAttributes, "disabled", props.disabled);
  setOptionalAttribute(inputAttributes, "required", props.required);
  setOptionalAttribute(inputAttributes, "autofocus", props.autofocus);
  setOptionalAttribute(inputAttributes, "aria-label", props.ariaLabel);
  setOptionalAttribute(
    inputAttributes,
    "aria-labelledby",
    props.ariaLabelledBy ?? labelId,
  );
  setOptionalAttribute(inputAttributes, "aria-describedby", describedBy);

  const controlInput = input(inputAttributes) as HTMLInputElement;

  const thumb = span({ class: "van-switch__thumb" });
  const controlAttributes: Props = {
    class: "van-switch__control",
    "aria-hidden": "true",
    "data-checked": () => String(checked.val),
  };
  setOptionalAttribute(controlAttributes, "data-disabled", props.disabled);
  const control = span(controlAttributes, thumb);

  root.append(controlInput, control);

  if (props.label !== undefined || props.description !== undefined) {
    const content = span({ class: "van-switch__content" });

    if (props.label !== undefined) {
      const labelAttributes: Props = {
        class: "van-switch__label",
      };
      setOptionalAttribute(labelAttributes, "id", labelId);
      const labelText = span(labelAttributes);
      appendOptionalChild(labelText, props.label);
      content.append(labelText);
    }

    if (props.description !== undefined) {
      const descriptionAttributes: Props = {
        class: "van-switch__description",
      };
      setOptionalAttribute(descriptionAttributes, "id", descriptionId);
      const description = span(descriptionAttributes);
      appendOptionalChild(description, props.description);
      content.append(description);
    }

    root.append(content);
  }

  return root;
};
