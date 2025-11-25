// components/LogoFlip.js
import React from "react";
import styles from "./LogoFlip.module.css";

export default function LogoFlip({
  frontSrc = "/images/logo.png",
  backSrc = "/images/srilanka.png",
  size = 120
}) {
  return (
    <div
      className={styles.wrapper}
      style={{ width: `${size}px`, height: `${size}px` }}
      role="img"
      aria-label="Kulture logo rotating to reveal Sri Lanka map"
    >
      <div className={styles.scene}>
        <div className={styles.card}>

          <div className={`${styles.face} ${styles.front}`}>
            <img
              src={frontSrc}
              alt="Kulture Logo"
              className={styles.faceImage}
              draggable="false"
            />
          </div>

          <div className={`${styles.face} ${styles.back}`}>
            <img
              src={backSrc}
              alt="Sri Lanka Map"
              className={styles.faceImage}
              draggable="false"
            />
          </div>

        </div>
      </div>
    </div>
  );
}
