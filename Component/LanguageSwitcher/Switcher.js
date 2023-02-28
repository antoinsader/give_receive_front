import { useState } from "react";
import i18n from "i18next";
import styles from "./Switcher.module.css";
const LanguageSwitcher = ({ footer }) => {
  const [selectedLanguage, setSelectedLanguage] = useState(i18n.language);

  const handleLanguageChange = (event) => {
    const languageCode = event.target.value;
    i18n.changeLanguage(languageCode);
    setSelectedLanguage(languageCode);
  };

  

  const getLanguageName = (language) => {
    switch (language) {
      case "ar":
        return "Arabic - العربية";
      case "en":
        return "English - الانكليزية";
      case "tr":
        return "Türkçe - Turkish";
    }
  };
  return (
    <select
      className={`${styles.select} ${footer ? styles.footer : ""}`}
      value={selectedLanguage}
      onChange={handleLanguageChange}
    >
      {Object.keys(i18n.services.resourceStore.data).map((language) => (
        <option key={language} value={language}>
          {getLanguageName(language)}
        </option>
      ))}
    </select>
  );
};

export default LanguageSwitcher;
