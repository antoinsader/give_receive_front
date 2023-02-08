import React, { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./Cards.module.css";
import SearchPanel from "../SeacrchPanel/SearchPanel";

const CardItem = ({ ele, deleteItem }) => {
  useEffect(() => {
    if(ele.tags) 
      console.log("tags: " , ele.tags);
  },[ele])

  return (
    <div className={styles.card}>
      
      <div className={styles.header}>

      {ele.title ? (
        <h3>
          {" "}
          {ele.icon ? ele.icon : ""} {ele.title}{" "}
        </h3>
      ) : (
        ""
      )}
{ele.tags ? (
        <div className={styles.tags}>
          {ele.tags.map(ee => (
            <div key={ee} className={styles.active}>
              {ee}
            </div>
          ))} 

        </div>
      ) : ""}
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
  const [qry, setQry] = useState("");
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

  useEffect(() => {
    if (qry == "") {
      setShowData(original);
    } else {
      const filt = original.filter(
        (ele) => ele.title.startsWith(qry) || ele.details.search(qry) > 0
      );
      setShowData(filt);
    }
  }, [qry]);

  return (
    <div className={styles.mainDiv}>
      <h1 className={styles.title}> {title}: </h1>
      <SearchPanel
        cities={cities}
        original={original}
        qry={qry}
        setQry={setQry}
        setShowData={setShowData}
      />

      <div className={styles.cardsWrapper + " "}>
        {showData.map((ele, idx) => (
          <CardItem key={idx} ele={ele} deleteItem={deleteItem} />
        ))}
      </div>
    </div>
  );
}
