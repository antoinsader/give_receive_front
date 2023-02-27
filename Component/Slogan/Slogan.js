import Link from "next/link";
import styles from "./Slogan.module.css";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../LanguageSwitcher/Switcher";

function Slogan ({ mobile }) {
  const { t } = useTranslation();

  return (
    <div style={mobile ? { flex: 1, textAlign: "center" } : {}}>
      <div>
      <h1 className={styles.title}>
        <Link href={"/"}>
          <a>
             <span> {t("SYRIAN_GIVE_AND_RECEIVE")} </span>
          </a>
        </Link>
      </h1>
      {mobile ? (
        ""
      ) : (
        <p className={styles.description}> {t("GIVE_OR_GET_HELP")} </p>
      )}
      </div>
      <div>
         <LanguageSwitcher></LanguageSwitcher>
    </div>
    </div>
  );
};

export default Slogan;
