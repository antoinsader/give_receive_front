import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { API_URL } from "../../apiConfig";
import Spinner from "../Spinner/Spinner";
import styles from "./SearchPanel.module.css";
import axios from "axios";

export default function SearchPanel({ displayedCards, setDisplayedCards, cardsType, setIsFiltering }) {
  const [citiesSelected, setCitiesSelected] = useState([]);
  const [tagsSelected, setTagsSelected] = useState([]);
  const [tags, setTags] = useState([]);
  const [cities, setCities] = useState([]);
  const [qry, setQry] = useState("");
  const [citiesNotAdded, setCitiesNotAdded] = useState(true);
  const [tagsNotAdded, setTagsNotAdded] = useState(true);
  const router = useRouter();
  const { query } = router;

  // This function is called when the user selects a city from the filter
const addCitToSrch = (ele) => {
  console.log("Adding city to search:", ele);
  setCitiesSelected((prev) =>
  prev.includes(ele) ? prev.filter((e) => e !== ele) : [...prev, ele]
  );
  };
  
  // This function is called when the user selects a tag from the filter
  const addTagToSrch = (ele) => {
  console.log("Adding tag to search:", ele);
  setTagsSelected((prev) =>
  prev.includes(ele) ? prev.filter((e) => e !== ele) : [...prev, ele]
  );
  };
  
  // This effect is triggered whenever the user changes the selected cities, tags, or query string
  useEffect(() => {
  console.log("Effect triggered with citiesSelected:", citiesSelected, "tagsSelected:", tagsSelected, "qry:", qry);
  // Filtering based on the tag ID passed in the URI
  if (query["tag"] && tags.find((ele) => ele.id == query["tag"])) {
  const tagFromId = tags.find((ele) => ele.id == query["tag"]).tag;
  setTagsSelected([tagFromId]);
  }
  
  // Filter the displayed cards based on the selected filters
// Filter the displayed cards based on the selected filters
const newAr = displayedCards.filter(
  (item) => {
    const detailsMatch = item.details.split(' ').some((word) => word.includes(qry));
    const titleMatch = item.title.split(' ').some((word) => word.includes(qry));
    const citiesMatch = citiesSelected.length === 0 || citiesSelected.includes(item.city);
    const tagsMatch = tagsSelected.length === 0 || tagsSelected.some((tag) => item.tags.includes(tag));
    return citiesMatch && tagsMatch && (detailsMatch || titleMatch);
  });

setDisplayedCards([...newAr]);
  console.log('filtered ARray is :',[...newAr])
  // Fetch the cities if they haven't been added yet
  if (citiesNotAdded) {
    axios
    .get(API_URL + "City/getAll")
    .then((res) => {
      const citys = [...res.data.map(c => c.city_name)]
    setCities(Array.from(new Set(citys)));
      setCitiesNotAdded(false);
  })
    .catch((ex) => console.error(ex));
  }
  
  // Fetch the tags if they haven't been added yet
  if (tagsNotAdded) {
  axios
  .get(API_URL + "Tags/getAll")
  .then((res) => {
  const filteredTags = res.data.filter((tag) => tag.type.toLowerCase().includes(cardsType));
  setTags(Array.from(new Set(filteredTags)));
  setTagsNotAdded(false);
  })
  .catch((ex) => console.error(ex));
  }
  if (citiesSelected.length == 0 && tagsSelected.length == 0 && !qry)
  setIsFiltering([]);
  else
  setIsFiltering([citiesSelected.length,tagsSelected.length,qry]);
  }, [citiesSelected, tagsSelected, qry]);

  return (
    <div className={styles.SearchPanel}>
      <div>
        <p>البحث عن المدينة </p>
        <div className={styles.citiesDiv}>
          {cities.length > 0 ? cities.map((ele) => (
            <div
              onClick={() => addCitToSrch(ele)}
              className={citiesSelected.includes(ele) ? styles.active : ""}
              key={ele}
            >
              <p>{ele}</p>
            </div>
          )) : <Spinner />}
        </div>
      </div>
      <div>
        <p>البحث عن طريق كلمات مفتاحية </p>
        <div className={styles.tagsDiv}>
          {tags.length > 0 ? tags.map((ele) => (
            <div
              onClick={() => addTagToSrch(ele.tag)}
              className={tagsSelected.includes(ele.tag) ? styles.active : ""}
              key={ele.id}
            >
              <p> {ele.tag}</p>
            </div>
          )) : <Spinner />}
        </div>
      </div>
      <div>
        <p>البحث عن كلمة </p>
        <div className={`${styles.form__group} ${styles.field}`}>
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
  )
}