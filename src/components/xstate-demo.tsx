"use client";

import { useMachine } from "@xstate/react";
import { Counter } from "@/components/counter";
import { Toggle } from "@/components/toggle";
import { counterMachine } from "@/machines/counter-machine";
import { toggleMachine } from "@/machines/toggle-machine";
import styles from "@/app/page.module.css";

export function XStateDemo() {
  const [toggleSnapshot, toggleSend] = useMachine(toggleMachine);
  const [counterSnapshot, counterSend] = useMachine(counterMachine, {
    input: { count: 999 },
  });

  return (
    <main className={styles.layout}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Next.js + XState</p>
        <h1>State machines in React</h1>
        <p className={styles.description}>
          Dos actores independientes demuestran transición de estado y acciones tipadas con XState
          5.
        </p>
      </header>

      <div className={styles.grid}>
        <Counter
          count={counterSnapshot.context.count}
          onIncrement={() => counterSend({ type: "INC" })}
          onDecrement={() => counterSend({ type: "DEC" })}
          onReset={() => counterSend({ type: "RESET" })}
        />
        <Toggle
          active={toggleSnapshot.matches("active")}
          onToggle={() => toggleSend({ type: "TOGGLE" })}
        />
      </div>
    </main>
  );
}
