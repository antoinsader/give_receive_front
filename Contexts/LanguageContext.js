import { createContext, useEffect, useState } from "react";
import i18n from "i18next";

export const LanguageContext = createContext();

export function LanguageProvider({ children }) {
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
    <LanguageContext.Provider
      value={{ selectedLanguage, handleLanguageChange, getLanguageName }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
