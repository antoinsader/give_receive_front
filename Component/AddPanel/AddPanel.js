import React, { useEffect, useState } from "react";
import axios from "axios";

import styles from "./AddPanel.module.css";
import { API_URL } from "../../apiConfig";

export default function Cards({ receive }) {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [city, setCity] = useState("حلب");
  const [tagsSelected, setTagsSelected] = useState([]);
  const [tagId, setTagId] = useState(0);

  const addForm = async () => {
    const body = {
      title,
      details,
      phoneNumber,
      city,
      tags: tagsSelected
    };
    // console.log("body: " , body);
    try {
      setLoading(true);
      if (receive) {
        const { data } = await axios.post(API_URL + "receive/", body);
        console.log("data: ", data);
        if (data._id) {
          const prevData = localStorage.getItem("receive")
            ? JSON.parse(localStorage.getItem("receive"))
            : [];
          prevData.push(data._id);
          localStorage.setItem("receive", JSON.stringify(prevData));
          window.location.reload();
        }
      } else {
        const { data } = await axios.post(API_URL + "give/", body);
        console.log("data: ", data);
        if (data._id) {
          const prevData = localStorage.getItem("give")
            ? JSON.parse(localStorage.getItem("give"))
            : [];
          prevData.push(data._id);
          localStorage.setItem("give", JSON.stringify(prevData));
          // window.location.reload();
        }
      }
      setLoading(false);
    } catch {
      setLoading(false);
    }
  };

  const addTagsSel = (ele) => {
    const newAr = tagsSelected;
    if (tagsSelected.find((e) => e == ele)) {
      const idx = tagsSelected.indexOf(ele);
      newAr.splice(idx, 1);
    } else {
      newAr.push(ele);
    }

    setTagId(newAr.length);
    setTagsSelected(newAr);
  };

  

  return (
    <div className={styles.root}>
      {receive ? <h1>طلب مساعدة: </h1> : <h1> تبرع: </h1>}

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
          <option className={styles.option} value={"حلب"}>
            حلب
          </option>
          <option className={styles.option} value={"حمص"}>
            حمص
          </option>
          <option className={styles.option} value={"اللاذقية"}>
            اللاذقية
          </option>
          <option className={styles.option} value={"دمشق"}>
            دمشق
          </option>
          <option className={styles.option} value={"حماة"}>
            حماة
          </option>
          <option className={styles.option} value={"طرطوس"}>
            طرطوس
          </option>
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
        {tags.map((ele, idx) => (
          <div
            key={idx}
            onClick={() => addTagsSel(ele)}
            className={tagsSelected.find((e) => e == ele) ? styles.active : {}}
          >
            <p>{ele}</p>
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
  );
}

const tags = ["حرامات", "البسة", "حليب", "حفوض", "ماء","سكن", "مال", "نقل", "غذاء"];
