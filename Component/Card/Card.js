import React, { useEffect } from "react";
import { BiPhoneCall, BiTrash, BiLike, BiDislike } from "react-icons/bi";
import styles from "./Cards.module.css";
import moment from "moment";
import "moment/locale/ar";
import { arabicMonths } from "./arabicMonths";
import { addFlag, addFeedback, markCalled, deleteItem, isStringOnlyZeros} from "./CardsHelper";

export default function Card({
  cardData,
  cardType
}) {
  // Update moment.js locale with Arabic month names
  useEffect(() => {
    moment.updateLocale("ar", { months: arabicMonths });
  }, [cardType]);

  // Render the card with its elements and buttons
  return (
    <div key={cardData._id} className={styles.card}>
      {/* Card header with title, if available */}
      <div className={styles.header}>
        {cardData.title ? <h3>{cardData.title} </h3> : ""}
        <hr className={styles.hr}></hr>
      </div>

      {/* Tags, if available */}
      <div>
        {cardData.tags ? (
          <div className={styles.tags}>
            {cardData.tags.map((ee, idx) => (
              <div key={idx} className={styles.active}>
                {ee}
              </div>
            ))}
          </div>
        ) : (
          ""
        )}
      </div>

      {/* Creation date, if available */}
      {cardData.createdAt ? (
        <p>
          {" "}
          تم النشر:{" "}
          {moment(cardData.createdAt)
            .locale("ar")
            .format("DD MMMM ، الساعة: h:mm a")}{" "}
        </p>
      ) : (
        ""
      )}

      {/* City, if available */}
      {cardData.city ? <h5 className={styles.city}> {cardData.city}</h5> : ""}

      {/* Details, if available */}
      {cardData.details ? <p> {cardData.details}</p> : ""}

      {/* Phone number, if available */}
      {cardData.phoneNumber && !isStringOnlyZeros(cardData.phoneNumber) ? <p> {cardData.phoneNumber}</p> : ""}

      {/* Feedback and flag buttons */}
      <div className={styles.divfeedback}>
        {
          // Like button, only shown if the card is feedbackable
          <button
            className={
              cardData.isFeedbackable ? styles.feedbackbtn : styles.feedbackcounter
            }
            onClick={cardData.isFeedbackable ? () => addFeedback(cardType,cardData._id) : () => {}}
          >
            <div className={styles.iconsContainer}>
              <BiLike className={styles.icons} />
              <div>{cardData.feedbacked}</div>
            </div>
          </button>
        }
        {
          // Dislike button, only shown if the card is feedbackable
          <button
            className={
              cardData.isFeedbackable ? styles.flagbtn : styles.flagcounter
            }
            onClick={cardData.isFeedbackable ? () => addFlag(cardType,cardData._id) : () => {}}
          >
            <div className={styles.iconsContainer}>
              <BiDislike className={styles.icons} />
              <div>{cardData.flagged}</div>
            </div>
          </button>
        }
      </div>

      {/* Call button */}
      <button
        className={styles.call}
        onClick={() => {
          location.href = `tel:${cardData.phoneNumber}`;
          markCalled(cardData._id);
        }}
      >
        اتصال <BiPhoneCall />
      </button>
      {/* 
    //The deletable attribute are only true if the id of the item exists in the local storage */}
      {cardData.deletable ? (
        <button
          className={styles.deletebtn}
          onClick={() => deleteItem(cardType,cardData._id)}
        >
          ازالة
          <BiTrash />
        </button>
      ) : (
        ""
      )}
    </div>)};
