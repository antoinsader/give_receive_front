import Link from "next/link";
import React from "react";
import styles from "./Todo.module.css";

export default function Todo({ data }) {
  return (
    <div>
      <svg
        className={styles.wave}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
      >
        <path
          fill="#0099ff"
          fillOpacity="0.8"
          d="M0,0L34.3,10.7C68.6,21,137,43,206,74.7C274.3,107,343,149,411,176C480,203,549,213,617,218.7C685.7,224,754,224,823,213.3C891.4,203,960,181,1029,154.7C1097.1,128,1166,96,1234,117.3C1302.9,139,1371,213,1406,250.7L1440,288L1440,320L1405.7,320C1371.4,320,1303,320,1234,320C1165.7,320,1097,320,1029,320C960,320,891,320,823,320C754.3,320,686,320,617,320C548.6,320,480,320,411,320C342.9,320,274,320,206,320C137.1,320,69,320,34,320L0,320Z"
        ></path>
      </svg>

      <div className={styles.post + " " + (data.completed ? styles.completed : styles.notCompleted)}>
        <h1> Task: {data.task} </h1>
        <h5> Userid: {data.user_id}</h5>
        <p> completed : {data.completed ? "True" : "False"}</p>
        <br />
        <Link href="/docs/todos"> Go back</Link>
      </div>
    </div>
  );
}
