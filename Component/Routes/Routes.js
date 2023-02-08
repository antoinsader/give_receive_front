import React from "react";
import Link from "next/link";
import styles from "./Routes.module.css";

export default function Routes({ title, listRoutes }) {
  return (
    <div className={styles.main}>
      <h1 className={styles.title}> {title} </h1>
      <p className={styles.subtitle}>
        {" "}
        You can use any of this routes available
      </p>
      <div className={styles.list}>
        {listRoutes.map((ele) => (
          <div key={ele.id} className={styles.listItem}>
            <h5 className={styles.name}> {ele.name} </h5>
            {ele.name == "GET" ? (
              <Link href={ele.route}>
                <a className={styles.route + " " + styles.get} target="_blank">
                 <p> {ele.route}</p>
                </a>
              </Link>
            ) : (
              <p className={styles.route}> {ele.route}</p>
            )}

            <p className={styles.description}> {ele.description} </p>
          </div>
        ))}
      </div>
    </div>
  );
}
