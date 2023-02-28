import { createContext, useEffect, useState } from "react";
import i18n from "i18next";
import { useTranslation } from "react-i18next";

export const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const { t } = useTranslation();

  const [selectedLanguage, setSelectedLanguage] = useState(i18n.language);
  const [styleDir, setStyleDir] = useState({direction:"rtl"});
  useEffect(() => {
    if(selectedLanguage == "ar")
      setStyleDir({direction: "rtl"})
    else
      setStyleDir({direction: "ltr"})
  },[selectedLanguage])
  
  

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

  const suggestions = sugDraft.map((ele) => ({
    ...ele,
    question: t(ele.question),
    btn: t(ele.btn),
  }));

  return (
    <LanguageContext.Provider
      value={{
        selectedLanguage,
        handleLanguageChange,
        getLanguageName,
        suggestions,
        styleDir
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

//The ids and the tags are connected and if you need to change the structure please leave the id related to the tag
//because in suggestions we have related for example حرامات to id 1

//type 1 is for people who wants to give, type 2 is for people who wants to get:
const sugDraft = [
  {
    id: 1,
    type: 1,
    question: "SUG_GIVE_VOLUNTEER1",
    btn: "SUG_GIVE_VOLUNTEER2",
    link: "/page/receive?tag=12",
  },
  {
    id: 2,
    type: 2,
    question: "SUG_REC_SHELTER1",
    btn: "SUG_REC_SHELTER2",
    link: "/page/receive?tag=6",
  },
  {
    id: 3,
    type: 1,
    question: "SUG_GIVE_MED1",
    btn: "SUG_GIVE_MED2",
    link: "/page/receive?tag=10",
  },
  {
    id: 4,
    type: 2,
    question: "SUG_REC_MILK1",
    btn: "SUG_REC_MILK2",
    link: "/page/receive?tag=3",
  },
  {
    id: 5,
    type: 1,
    question: "SUG_GIVE_MILK1",
    btn: "SUG_GIVE_MILK2",
    link: "/page/give?tag=3",
  },
  {
    id: 6,
    type: 2,
    question: "SUG_REC_EARTH1",
    btn: "SUG_REC_EARTH2",
    link: "/page/receive?tag=11",
  },
];
