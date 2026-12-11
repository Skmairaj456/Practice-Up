import { ownerQuestions } from "@/content/dashboard";
import styles from "./OwnerQuestions.module.css";

/** Owner questions and one-line answers, as a plain list. */
export default function OwnerQuestions() {
  return (
    <dl className={styles.list}>
      {ownerQuestions.map((item) => (
        <div key={item.q}>
          <dt>&ldquo;{item.q}&rdquo;</dt>
          <dd>{item.a}</dd>
        </div>
      ))}
    </dl>
  );
}
