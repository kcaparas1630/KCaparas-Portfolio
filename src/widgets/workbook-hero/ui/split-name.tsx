import styles from "./workbook-hero.module.css";

export function SplitName({ words }: { words: string[] }) {
  let index = 0;

  return (
    <span aria-hidden="true">
      {words.map((word, wordIndex) => (
        <span key={word}>
          {wordIndex > 0 && <br />}
          {Array.from(
            new Intl.Segmenter().segment(word),
            ({ segment }) => segment,
          ).map((char) => {
            const style = {
              animationDelay: `calc(${String(index++)} * var(--duration-stagger))`,
            };

            return (
              <span
                key={`${word}-${String(index)}`}
                className={styles.char}
                style={style}
              >
                {char}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}
