import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import { API_URL } from "../../apiConfig";
import Spinner from "../Spinner/Spinner";
import styles from "./SearchPanel.module.css";

export default function SearchPanel({
  displayedCards,
  setDisplayedCards,
  cardsType,
  setIsFiltering
}) {
  const [citiesSelected, setCitiesSelected] = useState([]);
  const [tagsSelected, setTagsSelected] = useState([]);
  const [tags, setTags] = useState([]);
  const [cities, setCities] = useState([]);
  const [qry, setQry] = useState("");
  const [citiesNotAdded, setCitiesNotAdded] = useState(true);
  const [tagsNotAdded, setTagsNotAdded] = useState(true);

  const router = useRouter();
  const { query } = router;

  // function to add a city to the selected cities list
  const addCitToSrch = (ele) => {
    console.log("Adding city to search:", ele);
    setCitiesSelected((prev) =>
      prev.includes(ele) ? prev.filter((e) => e !== ele) : [...prev, ele]
    );
  };

  // function to add a tag to the selected tags list
  const addTagToSrch = (ele) => {
    console.log("Adding tag to search:", ele);
    setTagsSelected((prev) =>
      prev.includes(ele) ? prev.filter((e) => e !== ele) : [...prev, ele]
    );
  };

  // effect that runs whenever the user changes the selected cities, tags, or query string
  useEffect(() => {
    console.log(
      "Effect triggered with citiesSelected:",
      citiesSelected,
      "tagsSelected:",
      tagsSelected,
      "qry:",
      qry
    );

    // filter the displayed cards based on the selected filters
    const newAr = displayedCards.filter((item) => {
      const detailsMatch = item.details
        .split(" ")
        .some((word) => word.includes(qry));
      const titleMatch = item.title
        .split(" ")
        .some((word) => word.includes(qry));
      const citiesMatch =
        citiesSelected.length === 0 || citiesSelected.includes(item.city);
      const tagsMatch =
        tagsSelected.length === 0 ||
        tagsSelected.some((tag) => item.tags.includes(tag));
      return citiesMatch && tagsMatch && (detailsMatch || titleMatch);
    });

    // update the displayed cards state with the filtered results
    setDisplayedCards([...newAr]);

    // fetch the cities if they haven't been added yet
    if (citiesNotAdded) {
      axios
        .get(API_URL + "City/getAll")
        .then((res) => {
          const citys = [...res.data.map((c) => c.city_name)];
          setCities(Array.from(new Set(citys)));
          setCitiesNotAdded(false);
        })
        .catch((ex) => console.error(ex));
    }

    // fetch the tags if they haven't been added yet
    if (tagsNotAdded) {
      axios
        .get(API_URL + "Tags/getAll")
        .then((res) => {
          const filteredTags = res.data.filter((tag) =>
            tag.type.toLowerCase().includes(cardsType)
          );
          setTags(Array.from(new Set(filteredTags)));
          setTagsNotAdded(false);
        })
        .catch((ex) => console.error(ex));
    }

    // update the filtering state
    if (citiesSelected.length === 0 && tagsSelected.length === 0 && !qry) {
      setIsFiltering([]);
    } else {
      setIsFiltering([citiesSelected.length, tagsSelected.length, qry]);
    }
  }, [citiesSelected, tagsSelected, qry]);

  return (
    // The main container for the search panel
    <div className={styles.SearchPanel}>

      {/* The container for the city filter */}
      <div>
        <p>البحث عن المدينة </p>
        <div className={styles.citiesDiv}>
          {/* If there are cities, map through them and create a div for each */}
          {cities.length > 0 ? cities.map((ele) => (
            <div
              // Call addCitToSrch function on click
              onClick={() => addCitToSrch(ele)}
              // Add 'active' class to selected cities
              className={citiesSelected.includes(ele) ? styles.active : ""}
              key={ele}
            >
              {/* Display the name of the city */}
              <p>{ele}</p>
            </div>
          )) : <Spinner />}
        </div>
      </div>

      {/* The container for the keyword filter */}
      <div>
        <p>البحث عن طريق كلمات مفتاحية </p>
        <div className={styles.tagsDiv}>
          {/* If there are tags, map through them and create a div for each */}
          {tags.length > 0 ? tags.map((ele) => (
            <div
              // Call addTagToSrch function on click
              onClick={() => addTagToSrch(ele.tag)}
              // Add 'active' class to selected tags
              className={tagsSelected.includes(ele.tag) ? styles.active : ""}
              key={ele.id}
            >
              {/* Display the name of the tag */}
              <p> {ele.tag}</p>
            </div>
          )) : <Spinner />}
        </div>
      </div>

      {/* The container for the search input */}
      <div>
        <p>البحث عن كلمة </p>
        <div className={`${styles.form__group} ${styles.field}`}>
          <input
            // Input type is text
            type="text"
            // Value of the input is set to the value of 'qry'
            value={qry}
            // Call setQry function on input change
            onChange={(e) => setQry(e.target.value)}
            // Add CSS class to the input element
            className={styles.form__field}
            // Placeholder text for the input
            placeholder="كلمة"
            // Input is required
            required
          />
          {/* The label for the search input */}
          <label className={styles.form__label}>كلمة </label>
        </div>
      </div>
    </div>
  );
}  