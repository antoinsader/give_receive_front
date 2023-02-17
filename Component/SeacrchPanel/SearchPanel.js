import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { API_URL } from "../../apiConfig";
import styles from "./SearchPanel.module.css";

export default function SearchPanel({ searchData, setShowData }) {
  const [citiesSelected, setCitiesSelected] = useState([]);
  const [tagsSelected, setTagsSelected] = useState([]);
  const [tags, setTags] = useState([]);
  const [cities, setCities] = useState([]);
  const [panelSearchData, setPanelSearchData] = useState(searchData);
  const [artgLen, setArtgLen] = useState(0);
  const [qry, setQry] = useState("");
  const router = useRouter();
  const { query } = router;

  const addCitToSrch = (ele) => {
    setCitiesSelected((selectedCities) => [...selectedCities, ele]);
  };

  const addTagToSrch = (ele) => {
    setTagsSelected((selectedTags) => {
      if (selectedTags.find((e) => e === ele)) {
        return selectedTags.filter((e) => e !== ele);
      } else {
        return [...selectedTags, ele];
      }
    });
  };

  useEffect(() => {
    setPanelSearchData(searchData);
    const cities = [];
    const tags = [];
    const newAr = [];
    searchData?.forEach((item) => {
      cities.push(item.city);
      if (item.city.length < 15) {
        const city = item.city;
        cities.push(city);
      }
      if (Array.isArray(item.tags)) {
        item.tags.forEach((tag) => {
          tags.push(tag);
        });
      } else {
        tags.push(item.tags);
      }
    });
    if (Array.isArray(panelSearchData)) {
      panelSearchData.forEach((item) => {
        if (
          (citiesSelected.length == 0 ||
            citiesSelected.find((c) => c == item.city)) &&
          (tagsSelected.length == 0 ||
            tagsSelected.find((ts) => item.tags.find((tt) => tt == ts))) &&
          (qry == "" ||
            (item.description &&
              item.description.startsWith(qry)) ||
            item.title.startsWith(qry))
        )
          newAr.push(item);
      });
    }
    setCities(cities);
    setTags(tags);
    setShowData(newAr);
  }, [    arLen,    artgLen,    qry,    searchData,    citiesSelected,    tagsSelected,    panelSearchData,  ]);

  useEffect(() => {
    if (tags && tags.length > 0) {
      if (query["tag"] && tags.find((ele) => ele.id == query["tag"])) {
        const tagFromId = tags.find((ele) => ele.id == query["tag"]).tag;
        setTagsSelected([tagFromId]);
        setArtgLen(1);
      }
    }
  }, [query, tags]);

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
          {tags &&
            tags.map((ele, idx) => (
              <div
                onClick={() => addTagToSrch(ele.tag)}
                className={
                  tagsSelected.find((e) => e == ele.tag) ? styles.active : ""
                }
                key={idx}
              >
                <p> {ele.tag}</p>
              </div>
            ))}
        </div>
      </div>
      <div className={styles.form_wrapper}>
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
        </div>
      </div>
    </div>
  );
}

// export async function getStaticProps() {
//   const {data} = await axios.get(API_URL + "Tags/getAll")

//   return {
//     props: {
//       tags:data,
//     },
//   }
// }
