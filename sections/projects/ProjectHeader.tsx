import type { ReactNode } from "react";
import styles from "./ProjectHeader.module.css";

interface Props {
  name: string;
  status?: string;
  inside: string;
  stack: string;
  /** Sin enlace mientras la web no tenga dominio público. */
  url?: string;
  children: ReactNode;
}

export default function ProjectHeader({ name, status, inside, stack, url, children }: Props) {
  return (
    <div className={`above ${styles.header}`}>
      <div className={styles.main}>
        <span className="stop" aria-hidden="true" />
        <h3 className={styles.name}>{name}</h3>
        {status && <p className={styles.status}>{status}</p>}
        <p className={styles.summary}>{children}</p>
      </div>
      <div>
        <p className={styles.inside}>Por dentro: {inside}</p>
        <p className={styles.stack}>{stack}</p>
        {url && (
          <a className={styles.link} href={url}>
            {new URL(url).hostname.replace("www.", "")}
          </a>
        )}
      </div>
    </div>
  );
}
