import { useState } from 'react';
import { useTranslation } from "react-i18next";
import i18n from 'i18next'

const LanguageSwitcher = () => {

    const [selectedLanguage, setSelectedLanguage] = useState(i18n.language);

    const handleLanguageChange = (event) => {
        const languageCode = event.target.value;
        i18n.changeLanguage(languageCode);
        setSelectedLanguage(languageCode);
    };

    
    return (
        <select value={selectedLanguage} onChange={handleLanguageChange}>
            {Object.keys(i18n.services.resourceStore.data).map((language) => (
                <option key={language} value={language}>
                    {language}
                </option>
            ))}
        </select>
    );
};

export default LanguageSwitcher;