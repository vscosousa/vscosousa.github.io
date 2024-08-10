import React from "react";
import styles from "./Contacts.module.css";

export const Contacts = () => {
  return (
    <div className={styles.contacts}>
      <div className={styles.contactItem}>
        <p>Phone: +351 935 311 831</p>
      </div>
      <div className={styles.contactItem}>
        <p>Email:
        <a href="mailto:vscosousa@gmail.com">vscosousa@gmail.com</a>
        </p>
      </div>
      <div className={styles.contactItem}>
        <p>LinkedIn:
        <a href="https://www.linkedin.com/in/vscosousa/">/vscosousa</a>
        </p>
      </div>
      <div className={styles.contactItem}>
        <p>"The only way to do great work is to love what you do." - Steve Jobs</p>
      </div>
    </div>
  );
};