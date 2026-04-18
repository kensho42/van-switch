import { fireEvent, getByLabelText, screen } from "@testing-library/dom";
import van from "vanjs-core";
import { describe, expect, test, vi } from "vitest";

import { Switch } from "../src";

const { div } = van.tags;

const mount = (node: Node) => {
  document.body.append(node);
  return node;
};

const checkedInput = (name: string) =>
  screen.getByLabelText(name) as HTMLInputElement;

describe("Switch", () => {
  test("updates controlled VanJS state when clicked", () => {
    const checked = van.state(false);
    mount(Switch({ checked, label: "Notifications" }));

    fireEvent.click(screen.getByLabelText("Notifications"));

    expect(checked.val).toBe(true);
  });

  test("reflects parent state updates in the native input", async () => {
    const checked = van.state(false);
    mount(Switch({ checked, label: "Billing alerts" }));

    checked.val = true;
    await Promise.resolve();

    expect(checkedInput("Billing alerts").checked).toBe(true);
  });

  test("uses defaultChecked for uncontrolled state", () => {
    mount(Switch({ defaultChecked: true, label: "Online" }));

    expect(checkedInput("Online").checked).toBe(true);
  });

  test("calls onChange with checked state and event", () => {
    const onChange = vi.fn();
    mount(Switch({ label: "Sync", onChange }));

    fireEvent.click(screen.getByLabelText("Sync"));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0]).toBe(true);
    expect(onChange.mock.calls[0][1]).toBeInstanceOf(Event);
  });

  test("participates in form data only when checked", () => {
    const form = document.createElement("form");
    form.append(Switch({ label: "Terms", name: "terms", value: "accepted" }));
    document.body.append(form);

    expect(new FormData(form).has("terms")).toBe(false);

    fireEvent.click(getByLabelText(form, "Terms"));

    expect(new FormData(form).get("terms")).toBe("accepted");
  });

  test("does not change when disabled", () => {
    const checked = van.state(false);
    mount(Switch({ checked, disabled: true, label: "Locked" }));

    fireEvent.click(screen.getByLabelText("Locked"));

    expect(checked.val).toBe(false);
    expect(checkedInput("Locked").checked).toBe(false);
  });

  test("label click toggles the switch", () => {
    mount(Switch({ label: "Airplane mode" }));

    fireEvent.click(screen.getByText("Airplane mode"));

    expect(checkedInput("Airplane mode").checked).toBe(true);
  });

  test("does not bubble clicks into ancestor handlers", () => {
    const checked = van.state(false);
    const parentClick = vi.fn();
    const parent = document.createElement("div");
    parent.addEventListener("click", parentClick);
    parent.append(Switch({ checked, label: "Edit?" }));
    mount(parent);

    fireEvent.click(screen.getByText("Edit?"));

    expect(parentClick).not.toHaveBeenCalled();
    expect(checked.val).toBe(true);
  });

  test("does not bubble input or change events into ancestor handlers", () => {
    const checked = van.state(false);
    const parentInput = vi.fn();
    const parentChange = vi.fn();
    const parent = document.createElement("div");
    parent.addEventListener("input", parentInput);
    parent.addEventListener("change", parentChange);
    parent.append(Switch({ checked, label: "Edit?" }));
    mount(parent);

    fireEvent.click(screen.getByText("Edit?"));

    expect(parentInput).not.toHaveBeenCalled();
    expect(parentChange).not.toHaveBeenCalled();
    expect(checked.val).toBe(true);
  });

  test("does not make a parent reactive child subscribe to controlled state", async () => {
    const checked = van.state(false);
    let renders = 0;
    mount(
      div(() => {
        renders += 1;
        return Switch({ checked, label: "Set manually" });
      }),
    );

    expect(renders).toBe(1);

    fireEvent.click(screen.getByText("Set manually"));
    await Promise.resolve();

    expect(checked.val).toBe(true);
    expect(renders).toBe(1);
  });

  test("uses wrapping label semantics without a redundant for attribute", () => {
    const root = mount(Switch({ label: "Wrapped" })) as HTMLLabelElement;

    expect(root.tagName).toBe("LABEL");
    expect(root.hasAttribute("for")).toBe(false);
  });

  test("wires description to aria-describedby", () => {
    mount(
      Switch({
        label: "Digest",
        description: "Send a weekly summary.",
        ariaDescribedBy: "external-help",
      }),
    );

    const input = screen.getByLabelText("Digest");
    const describedBy = input.getAttribute("aria-describedby") ?? "";

    expect(describedBy).toContain("external-help");
    expect(describedBy).toContain("van-switch-description-");
  });
});
