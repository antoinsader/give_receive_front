import React, { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./Cards.module.css";
import SearchPanel from "../SeacrchPanel/SearchPanel";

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

        <a className={styles.call} href={`tel:${ele.phoneNumber}`}>اتصال </a>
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

export default function Cards({ data, title,deleteItem , original,setShowData}) {
  const [qry,setQry] = useState("");
  const [cit,setCit] = useState("");

  useEffect(() => {
    if(qry == ""){
      setShowData(original);
    }else{
      const filt = original.filter(ele => ele.title.startsWith(qry) || ele.details.search(qry) > 0);
      setShowData(filt);
    }
  },[qry])
  useEffect(() => {
    if(cit == ""){
      setShowData(original);
    }else{
      const filt = original.filter(ele => ele.city.startsWith(cit));
      setShowData(filt);
    }
  },[cit])
  

  return (
    <div className={styles.mainDiv}>

      <h1 className={styles.title}> {title}: </h1>
      <SearchPanel  cit={cit} setCit={setCit} original={original} qry={qry} setQry={setQry} />
      
      <div className={styles.cardsWrapper + " "}>
        {data.map((ele, idx) => (
          <CardItem key={idx} ele={ele} deleteItem={deleteItem} />
        ))}
      </div>
    </div>
  );
}
