import styles from "./Faq.module.css";

export type FaqItem = { q: string; a: React.ReactNode };

export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className={styles.list}>
      {items.map((item) => (
        <details key={item.q} className={styles.item}>
          <summary className={styles.q}>{item.q}</summary>
          <div className={styles.a}>{item.a}</div>
        </details>
      ))}
    </div>
  );
}
