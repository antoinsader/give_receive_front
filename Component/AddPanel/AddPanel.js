import React, { useEffect, useState } from "react";
import axios from "axios";

import styles from "./AddPanel.module.css";
import { API_URL, tags, cities } from "../../apiConfig";
export default function Cards({ receive, lost, found, give, reclaim}) {
  //The following states control the inputs
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [city, setCity] = useState("حلب");
  const [tagsSelected, setTagsSelected] = useState([]);
  const [tagIdx, setTagIdx] = useState(0);
  const [flagged, setFlagged] = useState(0);
  const [feedbacked, setFeedbacked] = useState(0);
  const [loading, setLoading] = useState(false);

  //This state to control the collapse of the add form
  const [mobileCollapse, setMobileCollapse] = useState(false);

  //all tags and cities from the api
  // const [tags, setTags] = useState([]);
  // const [cities, setCities] = useState([]);
  // useEffect(() => {
  //   const func = async () => {

  //   };
  //   func();
  // }, []);

  //Function to send post request with the body to add a document
  const addForm = async () => {
    const body = {
      title,
      details,
      phoneNumber,
      flagged,
      feedbacked,
      city,
      tags: tagsSelected,
    };

    try {
      setLoading(true);

      if (receive) {
        const { data } = await axios.post(API_URL + "receive/", body);
        if (data._id) {
          //if the insertion was successfull, add the inserted item's id to the localstorage
          const prevData = localStorage.getItem("receive")
            ? JSON.parse(localStorage.getItem("receive"))
            : [];
          prevData.push(data._id);
          localStorage.setItem("receive", JSON.stringify(prevData));
          window.location.reload();
        }
      } else if (found) {
        const { data } = await axios.post(API_URL + "found/", body);
        if (data._id) {
          //if the insertion was successfull, add the inserted item's id to the localstorage
          const prevData = localStorage.getItem("found")
            ? JSON.parse(localStorage.getItem("found"))
            : [];
          prevData.push(data._id);
          localStorage.setItem("found", JSON.stringify(prevData));
          window.location.reload();
        }
    } else if (lost) {
      const { data } = await axios.post(API_URL + "lost/", body);
      if (data._id) {
        //if the insertion was successfull, add the inserted item's id to the localstorage
        const prevData = localStorage.getItem("lost")
          ? JSON.parse(localStorage.getItem("lost"))
          : [];
        prevData.push(data._id);
        localStorage.setItem("lost", JSON.stringify(prevData));
        window.location.reload();
      }
    } else if (reclaim) {
      const { data } = await axios.post(API_URL + "reclaim/", body);
      if (data._id) {
        //if the insertion was successfull, add the inserted item's id to the localstorage
        const prevData = localStorage.getItem("reclaim")
          ? JSON.parse(localStorage.getItem("reclaim"))
          : [];
        prevData.push(data._id);
        localStorage.setItem("reclaim", JSON.stringify(prevData));
        window.location.reload();
      }
    } else {
        const { data } = await axios.post(API_URL + "give/", body);
        if (data._id) {
          const prevData = localStorage.getItem("give")
            ? JSON.parse(localStorage.getItem("give"))
            : [];
          prevData.push(data._id);
          localStorage.setItem("give", JSON.stringify(prevData));
          window.location.reload();
        }
      }
      setLoading(false);
    } catch {
      setLoading(false);
    }
  };

  //When a user click on a tag in the "insert" form
  const addTagsSel = (ele) => {
    const newAr = tagsSelected;
    if (tagsSelected.find((e) => e == ele)) {
      const idx = tagsSelected.indexOf(ele);
      newAr.splice(idx, 1);
    } else {
      newAr.push(ele);
    }

    setTagsSelected(newAr);
    setTagIdx(newAr.length);
  };

  return (
    <div>
      {mobileCollapse ? (
        ""
      ) : (
        <div className={styles.btnMbl}>
          <button className="btn" onClick={() => setMobileCollapse(true)}>
            {give ? <h1>تبرع: </h1> : ""}
            {receive ? <h1>تسجيل مساعدة </h1> : ""}
            {lost ? <h1>تسجيل غرض مفقود </h1> : ""}
            {found ? <h1>تسجيل غرض عثرت عليه </h1> : ""}
            {reclaim ? <h1>تسجيل شكوى </h1> : ""}
          </button>
        </div>
      )}

      <div className={styles.root + " " + (mobileCollapse ? styles.show : "")}>
        <div>
          {give ? <h1>تبرع: </h1> : ""}
          {receive ? <h1>طلب مساعدة: </h1> : ""}
          {found ? <h1>تسجيل غرض عثرت عليه: </h1> : ""}
          {lost ? <h1>تسجيل غرض مفقود: </h1> : ""}
          {reclaim ? <h1>تسجيل شكوى </h1> : ""}
        </div>
        <div className={styles.form__group + " " + styles.field}>
          <input
            type="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={styles.form__field}
            placeholder="Name"
            required
          />
          <label className={styles.form__label}>اسم المادة</label>
        </div>
        <div className={styles.form__group + " " + styles.field}>
          <input
            type="number"
            value={phoneNumber}
            onChange={(e) => {
              setPhoneNumber(e.target.value);
            }}
            className={styles.form__field}
            placeholder="Phone number"
            required
          />
          <label className={styles.form__label}>رقم الهاتف</label>
        </div>

        <div className={styles.selectField}>
          <label>المدينة</label>

          <select
            className={styles.select}
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
            }}
          >
            {cities &&
              cities.map((cit, idx) => (
                <option
                  key={idx}
                  className={styles.option}
                  value={cit.city_name}
                >
                  {cit.city_name}
                </option>
              ))}
          </select>
        </div>

        <div className={styles.form__group + " " + styles.field}>
          <textarea
            type="input"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            className={styles.form__field}
            placeholder="Details"
            rows={5}
            required
          />
          <label className={styles.form__label}>تفاصيل</label>
        </div>

        <div className={styles.tags}>
          <p>ماذا تخص المادة ؟</p>
          {tags &&
            tags.map((ele, idx) => (
              <div
                key={idx}
                onClick={() => {
                  addTagsSel(ele.tag);
                }}
                className={
                  tagsSelected.find((e) => e == ele.tag) ? styles.active : {}
                }
              >
                <p>{ele.tag}</p>
              </div>
            ))}
        </div>

        <div>
          <button
            disabled={
              title == "" ||
              phoneNumber == "" ||
              phoneNumber.length < 4 ||
              details == "" ||
              loading
            }
            onClick={addForm}
            className="btn"
            style={{ marginTop: 40 }}
          >
            {loading ? "تتم الاضافة" : "اضافة"}
          </button>
        </div>
      </div>
    </div>
  );
}

