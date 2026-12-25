import { FarHills, Field } from "./land";
import { LookAround } from "./look-around";
import { NewSprouts } from "./new-sprouts";
import styles from "./scene.module.css";
import { SunKimo } from "./sun-kimo";

/**
 * The morning behind the page: Kimo is the sun, rising over a planted field.
 * It fills the screen and stays put while the page scrolls over it.
 */
export function Scene() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.halo} />
      <Cloud className={styles.cloudOne} />
      <Cloud className={styles.cloudTwo} />
      <Cloud className={styles.cloudThree} />
      <Cloud className={styles.cloudFour} />
      <FarHills className={styles.land} />
      <LookAround className={styles.sun}>
        <SunKimo />
      </LookAround>
      <Field className={styles.land} />
      <NewSprouts />
    </div>
  );
}

function Cloud({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 200 80" className={`${styles.cloud} ${className}`}>
      <path
        d="M34 78a26 26 0 0 1 0-52a30 30 0 0 1 10 2a40 40 0 0 1 74-6a30 30 0 0 1 44 18a20 20 0 0 1 6 38Z"
        fill="#fff"
      />
    </svg>
  );
}
