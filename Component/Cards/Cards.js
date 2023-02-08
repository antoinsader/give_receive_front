import React, { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./Cards.module.css";

const CardItem = ({ ele,deleteItem }) => {
  return (
    <div className={styles.card}>
      {ele.title ? (
        <h3>
          {" "}
          {ele.icon ? ele.icon : ""} {ele.title}{" "}
        </h3>
      ) : (
        ""
      )}
      {ele.city ? <h5> {ele.city}</h5> : ""}
      {ele.details ? <p> {ele.details}</p> : ""}
      
      {ele.phoneNumber ? <p> {ele.phoneNumber}</p> : ""}

      <div className={styles.call}>
        <a href={`tel:${ele.phoneNumber}`}>اتصال </a>
      </div>
      {ele.deletable ? (
        <button style={{ background: "red", marginTop: 10 }} className={styles.call} onClick={() => deleteItem(ele._id)}>
          ازالة 
        </button>
      ) : (
        ""
      )}
    </div>
  );
};

export default function Cards({ data, title,deleteItem }) {
  return (
    <div className={styles.mainDiv}>
      <h1 className={styles.title}> {title}: </h1>
      <div className={styles.cardsWrapper + " "}>
        {data.map((ele, idx) => (
          <CardItem key={idx} ele={ele} deleteItem={deleteItem} />
        ))}
      </div>
    </div>
  );
}
