import React, { useEffect, useState } from "react";
import { BiPhoneCall, BiTrash, BiLike, BiDislike, BiMap } from "react-icons/bi";
import styles from "./Cards.module.css";
import moment from "moment";
import { API_URL } from "../../apiConfig";

import "moment/locale/ar";
import "moment/locale/tr";

import { arabicMonths } from "./arabicMonths";
import {
  addFlag,
  addFeedback,
  markCalled,
  deleteItem,
  isStringOnlyZeros,
  checkCardsUserProperty,
} from "./CardsHelper";
import { useTranslation } from "react-i18next";
import axios from "axios";

export default function Card({ cardData, cardType }) {
  const [data, setData] = useState(cardData);
  const [tags, setTags] = useState([]);
  const { t, i18n } = useTranslation();
  const languageCode = i18n.language;

  // Update moment.js locale with Arabic month names
  useEffect(() => {
    moment.updateLocale("ar", { months: arabicMonths });
  }, [cardType, data]);

  useEffect(() => {
    const timestampKey = "tags_TimeStamp";
    const dataKey = "history_tags";

    const func = async () => {
      try {
        const storedTimestamp = localStorage.getItem(timestampKey);

        if (
          storedTimestamp &&
          isSameDay(new Date(storedTimestamp), new Date()) &&
          localStorage.getItem(dataKey)
        ) {
          setTags(JSON.parse(localStorage.getItem(dataKey)));
        } else {
          const resTags = await axios.get(API_URL + "Tags/getAll");
          const filteredTags = await resTags.data.filter((tag) =>
            tag.type.toLowerCase().includes(cardType)
          );
          setTags(filteredTags);
          const prevTags = localStorage.setItem(
            dataKey,
            JSON.stringify(filteredTags)
          );
          localStorage.setItem(timestampKey, new Date().toISOString());
        }
      } catch (ex) {
        console.error("ex: ", ex);
      }
    };

    func();
  }, []);

  // Render the card with its elements and buttons
  return (
    <div key={cardData._id} className={styles.card}>
      {/* Card header with title, if available */}
      <div className={styles.title}>
        {cardData.title ? <h3>{cardData.title} </h3> : ""}
        <hr className={styles.hr}></hr>
      </div>
      {/* Feedback and flag buttons */}
      <div className={styles.divfeedback}>
        {
          // Like button, only shown if the card is feedbackable
          <button
            className={
              cardData.isFeedbackable
                ? styles.feedbackbtn
                : styles.feedbackcounter
            }
            onClick={
              cardData.isFeedbackable
                ? () => addFeedback(cardType, cardData._id)
                : () => {}
            }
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
            onClick={
              cardData.isFeedbackable
                ? () => addFlag(cardType, cardData._id)
                : () => {}
            }
          >
            <div className={styles.iconsContainer}>
              <BiDislike className={styles.icons} />
              <div>{cardData.flagged}</div>
            </div>
          </button>
        }
      </div>
      {/* Tags, if available */}

      {cardData.tags ? (
        <div className={styles.tags}>
          {cardData.tags.map((ee, idx) =>
            ee.trim() != "" ? (
              <div key={idx} className={styles.active}>
                <a>
                  {languageCode == "ar"
                    ? ee
                    : tags.find((tt) => tt.tag == ee)
                    ? tags.find((tt) => tt.tag == ee).tag_eng
                      ? tags.find((tt) => tt.tag == ee).tag_eng
                      : ee
                    : ee}
                </a>
              </div>
            ) : (
              ""
            )
          )}
        </div>
      ) : (
        ""
      )}

      {/* City, if available */}
      {cardData.city ? (
        <h5 className={styles.city}>
          {" "}
          <BiMap className={styles.icons} /> {cardData.city}
        </h5>
      ) : (
        ""
      )}

      <div className={styles.cardDetails}>
        {/* Details, if available */}
        {cardData.details ? <p> {cardData.details}</p> : ""}

        {/* Creation date, if available */}
        {cardData.createdAt ? (
          <p className={styles.cardDate}>
            {" "}
            {t("PUBLISHED_AT")}{" "}
            {moment(cardData.createdAt)
              .locale(languageCode)
              .format(t("DATE_FORMAT"))}{" "}
          </p>
        ) : (
          ""
        )}

        {/* Phone number, if available */}
        {cardData.phoneNumber && !isStringOnlyZeros(cardData.phoneNumber) ? (
          <p> {cardData.phoneNumber}</p>
        ) : (
          ""
        )}
      </div>

      {/* Call button */}
      <button
        className={styles.call}
        onClick={() => {
          location.href = `tel:${cardData.phoneNumber}`;
          markCalled(data, setData);
        }}
      >
        {t("CALL")} <BiPhoneCall />
      </button>

      {/*//The checkCardsUserProperty returns true if the id of the item exists in the local storage */}

      {checkCardsUserProperty(cardData._id, cardType) ? (
        <button
          className={styles.deletebtn}
          onClick={() => deleteItem(cardType, cardData._id)}
        >
          {t("REMOVE")}
          <BiTrash />
        </button>
      ) : (
        ""
      )}
    </div>
  );
}

function isSameDay(date1, date2) {
  return (
    date1.getDate() === date2.getDate() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getFullYear() === date2.getFullYear()
  );
}
