import van from "vanjs-core";

import { Switch } from "../../src";
import "../../src/styles.css";
import "./styles.css";

const { button, code, div, form, h1, h2, p, section, span } = van.tags;

const notifications = van.state(false);
const betaAccess = van.state(true);
const formStatus = van.state("No submission yet.");

const Setting = (...children: Node[]) => div({ class: "setting" }, children);

const App = () =>
  div(
    { class: "page" },
    section(
      { class: "intro" },
      h1("Van Switch"),
      p("A native checkbox-backed switch for VanJS forms and settings."),
    ),
    section(
      { class: "demo-section" },
      h2("Controlled"),
      Setting(
        Switch({
          checked: notifications,
          label: "Notifications",
          description: "Receive product updates and account alerts.",
        }),
        p(
          { class: "state-readout" },
          "State: ",
          code(() => String(notifications.val)),
        ),
      ),
      button(
        {
          type: "button",
          onclick: () => {
            notifications.val = !notifications.val;
          },
        },
        "Toggle from parent",
      ),
    ),
    section(
      { class: "demo-section" },
      h2("Form Control"),
      form(
        {
          class: "settings-form",
          onsubmit: (event: SubmitEvent) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget as HTMLFormElement);
            formStatus.val = data.has("betaAccess")
              ? "Submitted with beta access enabled."
              : "Submitted with beta access disabled.";
          },
        },
        Setting(
          Switch({
            checked: betaAccess,
            name: "betaAccess",
            value: "yes",
            required: true,
            label: "Beta access",
            description: "Required for this demo form.",
          }),
        ),
        button({ type: "submit" }, "Submit"),
      ),
      p({ class: "state-readout" }, () => formStatus.val),
    ),
    section(
      { class: "demo-section" },
      h2("Variants"),
      Setting(
        Switch({
          defaultChecked: true,
          label: "Uncontrolled",
          description: "Uses internal state after initial render.",
        }),
      ),
      Setting(
        Switch({
          disabled: true,
          label: "Disabled",
          description: "Native disabled behavior blocks form changes.",
        }),
      ),
      Setting(
        Switch({
          className: "compact-switch",
          label: "Custom shape",
          description: "Styled through CSS variables on the root element.",
        }),
      ),
    ),
    section(
      { class: "demo-section external-label" },
      h2("External Label"),
      span({ id: "external-switch-label" }, "Composed label"),
      Switch({
        ariaLabelledBy: "external-switch-label",
        ariaDescribedBy: "external-switch-help",
      }),
      p(
        { id: "external-switch-help" },
        "Useful when the surrounding layout owns text placement.",
      ),
    ),
  );

van.add(document.querySelector("#app") as HTMLElement, App());
