import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";

import { API_URL } from "../../apiConfig";
import styles from "./SearchPanel.module.css";

export default function SearchPanel({ searchData, setShowData }) {
  //This is an array of cities selected by the filter
  const [citiesSelected, setCitiesSelected] = useState([]);
  //This is the array of tags that are selected by the filter
  const [tagsSelected, setTagsSelected] = useState([]);
  const [tags, setTags] = useState([]);
  const [cities, setCities] = useState([]);
  const [panelSearchData, setPanelSearchData] = useState(searchData);
  //The next two counters are just for triggering use effects when the citiesSelected or tagsSelected change
  const [arLen, setArLen] = useState(0);
  const [artgLen, setArtgLen] = useState(0);
  //qry is just a string that user types in the third filter
  const [qry, setQry] = useState("");
  //This hook to find query parameters passed in the URL
  const router = useRouter();
  const { query } = router;

  //This function is when user select a city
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

  //Function to add selected tag to selectedTag array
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

  //This effect triggered when user changes one of the filters so the data can be filtered.
  useEffect(() => {
    setPanelSearchData(searchData);
    var cities = [];
    var tags = [];
    const newAr = [];
    if (Array.isArray(panelSearchData)) {panelSearchData.forEach((item) => {
      if (
        (citiesSelected.length == 0 ||
          citiesSelected.find((c) => c == item.city)) &&
        (tagsSelected.length == 0 ||
          tagsSelected.find((ts) => item.tags.find((tt) => tt == ts))) &&
        (qry == "" ||
          (item.description && item.description.startsWith(qry)) ||
          item.title.startsWith(qry))
          )
        newAr.push(item);
        if (item.city.length < 15) {cities.push(city)};
        if (Array.isArray(item.tags))
        {item.tags.forEach((tag) => {tags.push(e)})} else {tags.push(item.tags)}
        cities.push(item.city)
      })};
    setCities(cities)
    setTags(tags)
    setShowData(newAr);
  }, [arLen, artgLen, qry, searchData]);

  //This hook is triggered at first to check the url query parameters
  useEffect(() => {
    if (tags && tags.length > 0) {
      //filtering based on the tag id passed in the URI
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
