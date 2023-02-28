import Link from "next/link";
import styles from "./Slogan.module.css";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../LanguageSwitcher/Switcher";
import Image from "next/image";

function Slogan({ mobile }) {
  const { t } = useTranslation();

  return (
    <div style={mobile ? { flex: 1, textAlign: "center" } : {display: "flex", alignItems:"center"}}>
      <div>
          <Link href={"/"}>
            <Image src="/logo.png" width={71} height={71} />
          </Link>
      </div>
      
      <div>
        <LanguageSwitcher />
      </div>
    </div>
  );
}

export default Slogan;
