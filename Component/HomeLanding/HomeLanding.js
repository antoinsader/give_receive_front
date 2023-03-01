import Link from "next/link";
import React, { useState, useEffect, useContext } from "react";
import { useTranslation } from "react-i18next";
import styles from "./HomeLanding.module.css";
import axios from "axios";
import SearchFilter from "../SeacrchPanel/SearchFilter";
import { API_URL } from "../../apiConfig";
import { useRouter } from "next/router";
import { LanguageContext } from "../../Contexts/LanguageContext";

export default function HomeLanding() {
  const { t } = useTranslation();
  const router = useRouter();
  const [citiesSelected, setCitiesSelected] = useState([]);
  const [tagsSelected, setTagsSelected] = useState([]);
  const [tags, setTags] = useState([]);
  const [cities, setCities] = useState([]);
  const { styleDir } = useContext(LanguageContext);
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

  const addTagToSrch = (ele) => {
    setTagsSelected((prev) => {
      if (prev.includes(ele.tag)) {
        // tag already exists, remove it from the array
        return prev.filter((e) => e !== ele.tag);
      } else {
        // tag doesn't exist, add it to the array
        return [...prev, ele.tag];
      }
    });
  };
  useEffect(() => {
    axios
      .get(API_URL + "City/getAll")
      .then((res) => {
        const citys = [...res.data.map((c) => c.city_name)];
        setCities(Array.from(new Set(citys)));
      })
      .catch((ex) => console.error(ex));
    axios
      .get(API_URL + "Tags/getAll")
      .then((res) => {
        const filteredTags = res.data.filter((tag) =>
          tag.type.toLowerCase().includes("receive")
        );
        setTags(Array.from(new Set(filteredTags)));
      })
      .catch((ex) => console.error(ex));
  }, []);

  const handleSearch = () => {
    localStorage.setItem(
      "SelectedTagsFromLanding",
      JSON.stringify(tagsSelected)
    );
    localStorage.setItem(
      "SelectedCitiesFromLanding",
      JSON.stringify(citiesSelected)
    );
    router.push("/page/give");
  };

  return (
    <div className={styles.root}>
      <div className={styles.header} style={styleDir}>
        <h1 className={styles.title}>{t("HEADER_TITLE")}</h1>
        <p className={styles.description}>{t("DONOR_DESCRIPTION")}</p>
        <p className={styles.description}>{t("RECIPIENT_DESCRIPTION")}</p>
        <div style={{ display: "flex" }}>
          <Link href="/page/give">
            <button className={styles.btn}>{t("GIVE_BUTTON")}</button>
          </Link>
          <Link href="/page/receive">
            <button className={styles.btn}>{t("RECEIVE_BUTTON")}</button>
          </Link>
        </div>
      </div>
      <div className={styles.search}>
        <h2> {t("IWANTDONATE")}</h2>

        <h5>{t("SEARCH_IN_ALL_PAGES")} </h5>
        <div className={styles.searchFields}>
          <SearchFilter
            allLabel={t("ALL_CITIES")}
            btnChooseLabel={t("CITY_CHOOSE")}
            pluralOfFilter={t("CITIES")}
            dataArraySelected={citiesSelected}
            allData={cities}
            addToSearchFun={addCitToSrch}
            bgdefault="white"
          />
          <SearchFilter
            allLabel={t("ALL_TAGS")}
            btnChooseLabel={t("TAG_CHOOSE")}
            pluralOfFilter={t("TAGS")}
            dataArraySelected={tagsSelected}
            allData={tags}
            addToSearchFun={addTagToSrch}
            bgdefault="white"
          />
        </div>
        <div style={{ marginTop: 20 }}>
          <button className={styles.btn} onClick={handleSearch}>
            {" "}
            {t("SEARCH")}
          </button>
        </div>
      </div>
    </div>
  );
}
