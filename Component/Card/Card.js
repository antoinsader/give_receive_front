import React, { useEffect } from "react";
import { BiPhoneCall, BiTrash, BiLike, BiDislike } from "react-icons/bi";
import styles from "../Cards/Cards.module.css";
import moment from "moment";
import "moment/locale/ar";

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

export default function Card({
  key,
  ele,
  deleteItem,
  addFeedback,
  markCalled,
  addFlag
}) 
{
  useEffect(() => {
    moment.updateLocale("ar", { months: arabicMonths });
  }, []);
  
  return (
    <div key={key} className={styles.card}>
      <div className={styles.header}>
        { ele.title ? <h3>{ele.title} </h3> : ""}
      </div>
      <div>
        {ele.tags? (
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

      {ele.createdAt? (
        <p>
          {" "}
          تم النشر:{" "}
          {moment(ele.createdAt)
            .locale("ar")
            .format("DD MMMM ، الساعة: h:mm a")}{" "}
        </p>
      ) : (
        ""
      )}

      {ele.city ? <h5 className={styles.city}> {ele.city}</h5> : ""}

      {ele.details ? <p> {ele.details}</p> : ""}

      {ele.phoneNumber ? <p> {ele.phoneNumber}</p> : ""}
      <div className={styles.divfeedback}>
        {
          <button
            className={
              ele.isFeedbackable ? styles.feedbackbtn : styles.feedbackcounter
            }
            onClick={ele.isFeedbackable ? () => addFeedback(ele._id) : () => {}}
          >
            <div className={styles.iconsContainer}>
              <BiLike className={styles.icons} />
              <div>{ele.feedbacked}</div>
            </div>
          </button>
        }
        {
          <button
            className={ele.isFeedbackable ? styles.flagbtn : styles.flagcounter}
            onClick={ele.isFeedbackable ? () => addFlag(ele._id) : () => {}}
          >
            <div className={styles.iconsContainer}>
              <BiDislike className={styles.icons} />
              <div>{ele.flagged}</div>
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
    </div>)};
