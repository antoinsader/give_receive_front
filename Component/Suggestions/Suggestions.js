//THIS COMPONENT LIST THE SUGGESTIONS AND GIVE THE ABILITY TO THE USER TO CHOOSE ONE OF THE SUGGESTIONS AND OPEN THE LINK

import React from "react";
import Link from "next/link";

import styles from "./Suggestions.module.css";
import { suggestions } from "../../apiConfig";

export default function Suggestions() {
  return (
    <div className={styles.sugs}>
      <h5>بحث تلقائي</h5>
      <div className={styles.questions}>
      {suggestions.map((ele, idx) => (
        <div className={styles.sug} key={idx}>
          <div>
            <h5> {ele.question}</h5>
          </div>

          <Link href={ele.link}>
            <div className={styles.btn}>{ele.btn}</div>
          </Link>
        </div>
      ))}
    </div>
    </div>
  );
}
