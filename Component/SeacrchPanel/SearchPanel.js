import React from "react";
import styles from "./SearchPanel.module.css";
export default function SearchPanel({ original, qry, setQry, cit,setCit }) {
  return (
    <div>
      <div>
        <p>البحث عن المدينة </p>
        <div className={styles.form__group + " " + styles.field}>
          <input
            type="input"
            value={cit}
            onChange={(e) => setCit(e.target.value)}
            className={styles.form__field}
            placeholder="البحث"
            required
          />
          <label className={styles.form__label}>المدينة </label>
        </div>
      </div>
      <div>
        <p>البحث عن كلمة </p>
        <div className={styles.form__group + " " + styles.field}>
          <input
            type="input"
            value={qry}
            onChange={(e) => setQry(e.target.value)}
            className={styles.form__field}
            placeholder="كلمة"
            required
          />
          <label className={styles.form__label}>كلمة </label>
        </div>
        
      </div>
      
    </div>
  );
}
