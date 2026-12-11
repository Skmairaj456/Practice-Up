import Image from "next/image";
import styles from "./Screenshot.module.css";

/**
 * A real app screenshot from /public/screenshots/<file>, in a simple browser frame.
 * Until the file exists, a neutral placeholder says what will go there.
 * Images are 16:10; see public/screenshots/README.txt.
 */
export default function Screenshot({ file, caption }: { file: string; caption: string }) {
  const src = `/screenshots/${file}`;
  // Listed at build time in next.config.ts; rebuild after adding a screenshot.
  const exists = (process.env.SCREENSHOTS ?? "").split(",").includes(file);

  return (
    <figure className={styles.figure}>
      <div className={styles.frame}>
        <div className={styles.bar} aria-hidden="true">
          <span className={styles.dots}>
            <i />
            <i />
            <i />
          </span>
          <span className={styles.address}>Practice Up</span>
        </div>
        {exists ? (
          <Image
            src={src}
            alt={caption}
            width={1600}
            height={1000}
            sizes="(min-width: 1200px) 700px, (min-width: 1024px) 60vw, 100vw"
            className={styles.image}
          />
        ) : (
          <div className={styles.placeholder} data-screenshot={src}>
            <span>Screenshot coming soon</span>
          </div>
        )}
      </div>
      <figcaption className={styles.caption}>
        {caption}
        {exists && (
          <>
            {" "}
            <a href={src} target="_blank" rel="noopener">
              Open full size<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </>
        )}
      </figcaption>
    </figure>
  );
}
