import styles from "@/app/page.module.css";

export interface ToggleProps {
  active: boolean;
  onToggle: () => void;
}

export function Toggle({ active, onToggle }: ToggleProps) {
  return (
    <section className={styles.card} aria-labelledby="toggle-title">
      <h1 id="toggle-title">Toggle status</h1>
      <output className={styles.value} aria-live="polite" aria-atomic="true">
        {active ? "On" : "Off"}
      </output>
      <div className={styles.actions}>
        <button type="button" className={styles.primaryButton} onClick={onToggle}>
          Toggle
        </button>
      </div>
    </section>
  );
}
