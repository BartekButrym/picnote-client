import type { PropsWithChildren } from "react";
import styles from "./backdrop.module.css";

export const Backdrop = ({ children }: PropsWithChildren) => (
  <div className={styles.backdrop}>{children}</div>
);
