import React, { useState, useEffect } from "react";
import { tags } from "../../apiConfig";
import styles from "./SearchPanel.module.css";
export default function SearchPanel({ original, cities, setShowData }) {
  const [citiesSelected, setCitiesSelected] = useState([]);
  const [tagsSelected, setTagsSelected] = useState([]);
  const [arLen, setArLen] = useState(0);
  const [artgLen, setArtgLen] = useState(0);
  const [qry, setQry] = useState("");

  const addCitToSrch = (ele) => {
    const newAr = citiesSelected;
    if (citiesSelected.find((e) => e == ele)) {
      const idx = citiesSelected.indexOf(ele);
      newAr.splice(idx, 1);
    } else {
      newAr.push(ele);
    }

    setArLen(newAr.length);
    setCitiesSelected(newAr);
  };

  const addTagToSrch = (ele) => {
    const newAr = tagsSelected;
    if (tagsSelected.find((e) => e == ele)) {
      const idx = tagsSelected.indexOf(ele);
      newAr.splice(idx, 1);
    } else {
      newAr.push(ele);
    }

    setArtgLen(newAr.length);
    setTagsSelected(newAr);
  };
  function applyFilters(data, filters) {
    return data.filter(function (item) {
      return Object.entries(filters).every(function ([key, value]) {
        if (!item.hasOwnProperty(key)) {
          return false;
        }
        return item[key] === value;
      });
    });
  }

  useEffect(() => {
    const newAr = [];
    original.forEach((item) => {
      if (
        (citiesSelected.length == 0 ||
          citiesSelected.find((c) => c == item.city)) &&
        (tagsSelected.length == 0 ||
          tagsSelected.find((ts) => item.tags.find((tt) => tt == ts))) &&
        (qry == "" ||
          ((item.description && item.description.startsWith(qry)) || item.title.startsWith(qry)))
      )
        newAr.push(item);
    });
    setShowData(newAr);
  }, [arLen, artgLen, qry]);


  return (
    <div>
      <div>
        <p>البحث عن المدينة </p>
        <div className={styles.citiesDiv}>
          {cities.map((ele, idx) => (
            <div
              onClick={() => addCitToSrch(ele)}
              className={
                citiesSelected.find((e) => e == ele) ? styles.active : ""
              }
              key={idx}
            >
              <p> {ele}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <p>البحث عن طريق كلمات مفتاحية </p>
        <div className={styles.tagsDiv}>
          {tags.map((ele, idx) => (
            <div
              onClick={() => addTagToSrch(ele)}
              className={
                tagsSelected.find((e) => e == ele) ? styles.active : ""
              }
              key={idx}
            >
              <p> {ele}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <p>البحث عن كلمة </p>
        <div className={styles.form__group + " " + styles.field}>
          <input
            type="input"
            value={qry}
            onChange={(e) => setQry(e.target.value)}
            className={styles.form__field}
            placeholder="كلمة"
            required
          />
          <label className={styles.form__label}>كلمة </label>
        </div>
      </div>
    </div>
  );
}
