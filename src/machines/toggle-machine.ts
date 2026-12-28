import { setup } from "xstate";

export type ToggleEvent = { type: "TOGGLE" };

export const toggleMachine = setup({
  types: {
    events: {} as ToggleEvent,
  },
}).createMachine({
  id: "toggle",
  initial: "inactive",
  states: {
    inactive: {
      on: { TOGGLE: "active" },
    },
    active: {
      on: { TOGGLE: "inactive" },
    },
  },
});
