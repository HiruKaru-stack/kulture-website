// components/Hero.js
import React from "react";
import styles from "./Hero.module.css";
import LogoFlip from "./LogoFlip";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>

        {/* LEFT SIDE */}
        <div className={styles.left}>

          {/* Large multi-line rounded badge with the two supporting sentences */}
          <div className={styles.infoBadge} role="note" aria-label="Kulture info">
            <p className={styles.badgeLine}>
              Discover authentic yoga experiences guided by Sri Lanka’s most trusted local teachers
            </p>
            <p className={styles.badgeLine}>
              Connect instantly, book effortlessly, and begin your journey to calm.
            </p>
          </div>

          {/* Main headline (single orange sentence) */}
          <h1 className={styles.title}>
            Find Your Peace With the Right Teacher, Right Away.
          </h1>

        </div>

        {/* RIGHT SIDE: orange box + rotating logo */}
        <div className={styles.right}>
          <div className={styles.logoBox}>
            <LogoFlip
              frontSrc="/images/logo.png"
              backSrc="/images/srilanka.png"
              size={120}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
