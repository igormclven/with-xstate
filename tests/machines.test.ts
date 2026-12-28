import { createActor } from "xstate";
import { describe, expect, it } from "vitest";
import { counterMachine } from "@/machines/counter-machine";
import { toggleMachine } from "@/machines/toggle-machine";

describe("counterMachine", () => {
  it("starts at zero and handles increment, decrement and reset", () => {
    const actor = createActor(counterMachine, { input: {} }).start();

    expect(actor.getSnapshot().context.count).toBe(0);

    actor.send({ type: "INC" });
    expect(actor.getSnapshot().context.count).toBe(1);

    actor.send({ type: "DEC" });
    expect(actor.getSnapshot().context.count).toBe(0);

    actor.send({ type: "INC" });
    actor.send({ type: "RESET" });
    expect(actor.getSnapshot().context.count).toBe(0);

    actor.stop();
  });

  it("accepts an initial count through input", () => {
    const actor = createActor(counterMachine, {
      input: { count: 999 },
    }).start();

    expect(actor.getSnapshot().context.count).toBe(999);

    actor.stop();
  });
});

describe("toggleMachine", () => {
  it("toggles between inactive and active", () => {
    const actor = createActor(toggleMachine).start();

    expect(actor.getSnapshot().matches("inactive")).toBe(true);

    actor.send({ type: "TOGGLE" });
    expect(actor.getSnapshot().matches("active")).toBe(true);

    actor.send({ type: "TOGGLE" });
    expect(actor.getSnapshot().matches("inactive")).toBe(true);

    actor.stop();
  });
});
