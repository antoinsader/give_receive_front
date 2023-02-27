import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import { API_URL } from "../../apiConfig";
import Spinner from "../Spinner/Spinner";
import styles from "./SearchPanel.module.css";
import { useTranslation } from 'react-i18next';

export default function SearchPanel({
  displayedCards,
  setDisplayedCards,
  cardsType,
  setIsFiltering
}) {
  const { t } = useTranslation();
  const [citiesSelected, setCitiesSelected] = useState([]);
  const [tagsSelected, setTagsSelected] = useState([]);
  const [tags, setTags] = useState([]);
  const [cities, setCities] = useState([]);
  const [qry, setQry] = useState("");
  const [citiesNotAdded, setCitiesNotAdded] = useState(true);
  const [tagsNotAdded, setTagsNotAdded] = useState(true);
  const [fetchingData, setFetchingData] = useState(false);

  const router = useRouter();
  const { query } = router;

  // function to add a city to the selected cities list
  const addCitToSrch = (ele) => {
    setCitiesSelected((prev) => {
      if (prev.includes(ele)) {
        // city already exists, remove it from the array
        return prev.filter((e) => e !== ele);
      } else {
        // city doesn't exist, add it to the array
        return [...prev, ele];
      }
    });
  };
  
  // function to add a tag to the selected tags list
  const addTagToSrch = (ele) => {
    setTagsSelected((prev) => {
      if (prev.includes(ele)) {
        // tag already exists, remove it from the array
        return prev.filter((e) => e !== ele);
      } else {
        // tag doesn't exist, add it to the array
        return [...prev, ele];
      }
    });
  };

  // effect that runs whenever the user changes the selected cities, tags, or query string
  useEffect(() => {
    // update the filtering state
    if (citiesSelected.length === 0 && tagsSelected.length === 0 && !qry) {
      setIsFiltering([]);
    }
    else {
      // fetch cards based on the selected filters
      setFetchingData(true);
      console.log(API_URL + cardsType + '/ilter/?title=' + qry
        + '&detaisls=' + qry
        + '&phoneNumber=' + qry
        + '&city=' + citiesSelected
        + '&tags=' + tagsSelected);
      const filters = {
        city: citiesSelected.length > 0 ? JSON.stringify(citiesSelected) : null,
        tags: tagsSelected.length > 0 ? JSON.stringify(tagsSelected) : null,
        title: qry ? (/^\d+$/.test(qry) ? null : qry) : null,
        phoneNumber: qry ? (/^\d+$/.test(qry) ? qry : null) : null,
        details: qry ? (/^\d+$/.test(qry) ? null : qry) : null
      }
      axios
        .get(API_URL + cardsType + '/filter', { params: filters })
        .then((res) => {
          console.log('response is ', res.data);
          setFetchingData(false);
          setDisplayedCards([...res.data]);
          setIsFiltering(new Array(res.data.count, citiesSelected.length, tagsSelected.length, qry));
        })
        .catch((ex) => console.error(ex));
      // update the displayed cards state with the filtered results
    }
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

  }, [citiesSelected, tagsSelected, qry]);

  return (
    // The main container for the search panel
    <div className={styles.SearchPanel}>
      {t('SEARCH_IN_ALL_PAGES')}:
      {/* The container for the city filter */}
      <div>
        <p>{t('SEARCH_BY_CITY')}</p>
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
        <p>{t('SEARCH_BY_KEYWORD')}</p>
        <div className={styles.tagsDiv}>
          {/* If there are tags, map through them and create a div for each */}
          {(tags.length > 0) ? tags.map((ele) => (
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
        {fetchingData ? <p>{t('SEARCHING')}</p> : <p>{t('SEARCH_BY_WORD_OR_PHONE')}</p>}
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
            placeholder={t('ENTER_A_WORD')}
            // Input is required
            required
          />
          {/* The label for the search input */}
        </div>
      </div>
    </div>
  );
}  