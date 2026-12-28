import { assign, setup } from "xstate";

export type CounterContext = {
  count: number;
};

export type CounterInput = {
  count?: number;
};

export type CounterEvent = { type: "INC" } | { type: "DEC" } | { type: "RESET" };

export const counterMachine = setup({
  types: {
    context: {} as CounterContext,
    input: {} as CounterInput,
    events: {} as CounterEvent,
  },
}).createMachine({
  initial: "active",
  context: ({ input }) => ({ count: input.count ?? 0 }),
  states: {
    active: {
      on: {
        INC: {
          actions: assign({
            count: ({ context }) => context.count + 1,
          }),
        },
        DEC: {
          actions: assign({
            count: ({ context }) => context.count - 1,
          }),
        },
        RESET: {
          actions: assign({
            count: () => 0,
          }),
        },
      },
    },
  },
});
