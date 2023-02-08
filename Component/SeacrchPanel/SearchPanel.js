import React, {useState, useEffect} from "react";
import styles from "./SearchPanel.module.css";
export default function SearchPanel({
  original,
  qry,
  setQry,
  cities,
  setShowData,
}) {
    const [citiesSelected, setCitiesSelected] = useState([]);
    const [arLen, setArLen] = useState(0);
  

  const addCitToSrch = (ele) => {
      const newAr = citiesSelected;
      if (citiesSelected.find((e) => e == ele)) {
          const idx = citiesSelected.indexOf(ele);
      newAr.splice(idx, 1);
    } else {
        newAr.push(ele);
    }
    
    console.log("hhhhhhhhhh", newAr);
    setArLen(newAr.length);
    setCitiesSelected(newAr);
  };

  useEffect(() => {
    console.log("citiesselected: ", citiesSelected);

    if (citiesSelected.length == 0) {
      setShowData(original);
    } else {
      const newAr = [];
      original.forEach((d) => {
        if (citiesSelected.find((c) => c == d.city)) newAr.push(d);
      });
      setShowData(newAr);
    }
  }, [arLen]);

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
