import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/router";
import { FaArrowDown } from "react-icons/fa";
import { BiPhoneCall, BiTrash, BiLike, BiDislike } from "react-icons/bi";
import styles from "./Cards.module.css";
import SearchPanel from "../SeacrchPanel/SearchPanel";
import moment from 'moment';
import { tags } from "../../apiConfig";
import 'moment/locale/ar';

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
  "كانون الأول"
];

//This is not the main component, the CardItem is just a component to represent an item with the card
const CardItem = ({
  ele,
  deleteItem,
  addFeedback,
  markCalled,
  addFlag,
  idx,
}) => {
  return (
    <div key={idx} className={styles.card}>
      <div className={styles.header}>
        {ele.title ? <h3>{ele.title} </h3> : ""}
      </div>
      <div>
        {ele.tags ? (
          <div className={styles.tags}>
            {ele.tags.map((ee, idx) => (
              <div key={idx} className={styles.active}>
                {ee}
              </div>
            ))}
          </div>
        ) : (
          ""
        )}
      </div>

      {ele.createdAt ? <p> تم النشر: {moment(ele.createdAt).locale('ar').format('DD MMMM ، الساعة: h:mm a')} </p> : ""}

      {ele.city ? <h5 className={styles.city}> {ele.city}</h5> : ""}

      {ele.details ? <p> {ele.details}</p> : ""}

      {ele.phoneNumber ? <p> {ele.phoneNumber}</p> : ""}

      {/* //The feedback buttons trigger the add feedback function if the device calls the number
       */}
      <div className={styles.divfeedback}>
        {
          <button
            className={
              ele.isFeedbackable ? styles.feedbackbtn : styles.feedbackcounter
            }
            onClick={ele.isFeedbackable ? () => addFeedback(ele._id) : () => {}}
          >
            <div
              title={
                !ele.isFeedbackable
                  ? "هذا الزر يكون فعال في حال قمت بالاتصال بالرقم"
                  : "الرجاء اضغط هنا اذا كان الرقم استجاب لك"
              }
              className={styles.iconsContainer}
            >
              <BiLike className={styles.icons} />
              {ele.feedbacked}
            </div>
          </button>
        }
        {
          <button
            className={ele.isFeedbackable ? styles.flagbtn : styles.flagcounter}
            onClick={ele.isFeedbackable ? () => addFlag(ele._id) : () => {}}
          >
            <div
              title={
                !ele.isFeedbackable
                  ? "هذا الزر يكون فعال في حال قمت بالاتصال بالرقم"
                  : "الرجاء اضغط هنا اذا كان الرقم لم يستجيب لك"
              }
              className={styles.iconsContainer}
            >
              <BiDislike className={styles.icons} />
              {ele.flagged}
            </div>
          </button>
        }
      </div>

      <button
        className={styles.call}
        onClick={() => {
          location.href = `tel:${ele.phoneNumber}`;
          markCalled(ele._id);
        }}
      >
        اتصال <BiPhoneCall />
      </button>
      {/* 
    //The deletable attribute are only true if the id of the item exists in the local storage */}
      {ele.deletable ? (
        <button
          className={styles.deletebtn}
          onClick={() => deleteItem(ele._id)}
        >
          ازالة
          <BiTrash />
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
  addFeedback,
  addFlag,
  markCalled,
  original,
  setShowData,
  tags,
}) {
  //Get the query parameters from url
  const router = useRouter();
  const { query } = router;

  //this ref to scroll down to a div when url query parameter exists
  const myRef = useRef(null);
  //If there is a tag inside the query parameters, scroll down to results
  useEffect(() => {
    moment.updateLocale('ar', { months: arabicMonths });
    if (query["tag"] && tags.find((ele) => ele.id == query["tag"])) {
      window.scrollTo({
        top: myRef.current.offsetTop,
        behavior: "smooth",
      });
    }
  }, [query]);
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
        cities={cities}
        original={original}
        setShowData={setShowData}
        tags={tags}
      />

      <div className={styles.cardsWrapper + " "} ref={myRef}>
        {showData.map((ele, idx) => (
          <CardItem
            key={idx}
            ele={ele}
            deleteItem={deleteItem}
            addFeedback={addFeedback}
            addFlag={addFlag}
            markCalled={markCalled}
          />
        ))}
      </div>
    </div>
  );
}
