import React, { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./Cards.module.css";
import SearchPanel from "../SeacrchPanel/SearchPanel";

const CardItem = ({ ele, deleteItem, idx }) => {
  return (
    <div key={idx} className={styles.card}>
      <div className={styles.header}>
        {ele.title ? (
          <h3>
             {ele.title}{" "}
          </h3>
        ) : (
          ""
        )}
        {ele.tags ? (
          <div className={styles.tags}>
            {ele.tags.map((ee,idx) => (
              <div key={idx} className={styles.active}>
                {ee}
              </div>
            ))}
          </div>
        ) : (
          ""
        )}
      </div>

      {ele.city ? <h5> {ele.city}</h5> : ""}

      {ele.details ? <p> {ele.details}</p> : ""}

      {ele.phoneNumber ? <p> {ele.phoneNumber}</p> : ""}

      <a className={styles.call} href={`tel:${ele.phoneNumber}`}>
        اتصال{" "}
      </a>
      {ele.deletable ? (
        <button
          style={{ background: "red", marginTop: 10 }}
          className={styles.call}
          onClick={() => deleteItem(ele._id)}
        >
          ازالة
        </button>
      ) : (
        ""
      )}
    </div>
  );
};

export default function Cards({
  showData,
  title,
  deleteItem,
  original,
  setShowData,
}) {
  //Here after initialize an empty cities array, the useeffect function look for the cities of the data and put them in the cities array,
  //The cities array then passed to the searchpanel so it can be filtered with
  //The cities items are showing in the filter of the cities
  const [cities, setCities] = useState([]);
  useEffect(() => {
    const ar = [];
    original.forEach((d) => {
      if (!ar.find((c) => c == d.city)) {
        ar.push(d.city);
      }
    });
    setCities(ar);
  }, [original]);

  return (
    <div className={styles.mainDiv}>
      <h1 className={styles.title}> {title}: </h1>
      <SearchPanel
        cities={cities}
        original={original}
        setShowData={setShowData}
      />

      <div className={styles.cardsWrapper + " "}>
        {showData.map((ele, idx) => (
          <CardItem idx={idx} ele={ele} deleteItem={deleteItem} />
        ))}
      </div>
    </div>
  );
}
