import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/router";
import { FaArrowDown } from "react-icons/fa";
import styles from "./Cards.module.css";
import moment from "moment";
import "moment/locale/ar";
import Paginator from "../Paginator/cardPaginator";
import SearchPanel from "../SeacrchPanel/SearchPanel";

const arabicMonths = [
  "كانون الثاني",
  "شباط",
  "آذار",
  "نيسان",
  "أيار",
  "حزيران",
  "تموز",
  "آب",
  "أيلول",
  "تشرين الأول",
  "تشرين الثاني",
  "كانون الأول",
];

export default function Cards({
  showData,
  title,
  deleteItem,
  addFeedback,
  addFlag,
  markCalled,
  tags,
}) {
  //Get the query parameters from url
  const router = useRouter();
  const { query } = router;

  //this ref to scroll down to a div when url query parameter exists
  const myRef = useRef(null);
  //If there is a tag inside the query parameters, scroll down to results
  useEffect(() => {
    moment.updateLocale("ar", { months: arabicMonths });
    if (query["tag"] && tags.find((ele) => ele.id == query["tag"])) {
      window.scrollTo({
        top: myRef.current.offsetTop,
        behavior: "smooth",
      });
    }
  }, [query]);
  return (
    <div className={styles.mainDiv}>
      <div style={{ position: "relative" }}>
        <h1 className={styles.title}> {title}: </h1>
        <div
          className="scroll-down-arrow-container"
          style={{ bottom: "-45px !important", left: "-10% !important" }}
        >
          <FaArrowDown className="scroll-down-arrow" />
        </div>
      </div>

      <SearchPanel
        items={showData}
        setShowData={()=>{}}
      />

      <div className={styles.cardsWrapper + " "} ref={myRef}>
        <Paginator
          items={showData}
          itemsPerPage={6}
          deleteItem={deleteItem}
          addFeedback={addFeedback}
          addFlag={addFlag}
          markCalled={markCalled}
        />

      </div>
    </div>
  );
}
