import styles from "./section-label.module.css";

interface Properties {
  text: string;
  id?: string;
}

export function SectionLabel({ text, id }: Properties) {
  return (
    <h2 className={styles.label} id={id} data-reveal>
      {text}
    </h2>
  );
}
