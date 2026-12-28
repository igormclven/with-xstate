import styles from "@/app/page.module.css";

export interface CounterProps {
  count: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
}

export function Counter({ count, onIncrement, onDecrement, onReset }: CounterProps) {
  return (
    <section className={styles.card} aria-labelledby="counter-title">
      <h1 id="counter-title">Count</h1>
      <output className={styles.value} aria-live="polite" aria-atomic="true">
        {count}
      </output>
      <div className={styles.actions}>
        <button type="button" onClick={onDecrement} aria-label="Decrease count">
          -1
        </button>
        <button
          type="button"
          className={styles.primaryButton}
          onClick={onIncrement}
          aria-label="Increase count"
        >
          +1
        </button>
        <button type="button" onClick={onReset}>
          Reset
        </button>
      </div>
    </section>
  );
}
