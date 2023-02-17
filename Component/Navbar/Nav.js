import { useState, useEffect } from "react";
import Link from "next/link";
import { IoMenu, IoCloseSharp } from "react-icons/io5";
import axios from "axios";
import { useRouter } from "next/router";

import Slogan from "../Slogan/Slogan";
import styles from "./Nav.module.css";
import { API_URL } from "../../apiConfig";

const NavDesktop = () => {
  const router = useRouter();
  const currentPath = router.pathname;

  return (
    <nav className={styles.nav + " " + styles.navDesktop}>
      <Slogan />
      <ul>
        <li className={currentPath === "/urgent" ? styles.lidanger : styles.lidanger}>
          <Link href={"/urgent"}> إبلاغ عن شخص تحت الأنقاض </Link>
        </li>
        <li className={currentPath === "/reclaim" ? styles.active : ""}>
          <Link href={"/reclaim"}> شكاوى </Link>
        </li>
        <li className={currentPath === "https://syr-shelters.onrender.com/" ? styles.active : ""}>
          <Link href={"https://syr-shelters.onrender.com/"}> ملاجئ </Link>
        </li>
        <li className={currentPath === "https://earthquake23.info/" ? styles.active : ""}>
          <Link href={"https://earthquake23.info/"}> البحث عن المفقودين </Link>
        </li>
        <li className={currentPath === "/found" ? styles.active : ""}>
          <Link href={"/found"}> موجودات </Link>
        </li>
        <li className={currentPath === "/lost" ? styles.active : ""}>
          <Link href={"/lost"}> مفقودات </Link>
        </li>
        <li className={currentPath === "/give" ? styles.active : ""}>
          <Link href={"/give"}> تبرع </Link>
        </li>
        <li className={currentPath === "/receive" ? styles.active : ""}>
          <Link href={"/receive"}> طلب </Link>
        </li>
        <li className={currentPath === "/" ? styles.active : ""}>
          <Link href={"/"}> الرئيسية </Link>
        </li>
      </ul>
    </nav>
  );
}

const NavMobile = ({ tags }) => {
  const [MobileListOpen, setMobileListOpen] = useState(false);

  const router = useRouter();
  const currentPath = router.pathname;

  return (
    <nav className={styles.navMobile}>
      <IoMenu onClick={() => setMobileListOpen(true)} />
      <Slogan mobile />
      <div
        className={styles.mobList + " " + (MobileListOpen ? styles.open : "")}
      >
        <IoCloseSharp
          className={styles.close}
          onClick={() => setMobileListOpen(false)}
        />
        <ul>
          <li>
            <Link href={"/"}>
              <a
                className={currentPath === "/" ? styles.active : ""}
                onClick={() => setMobileListOpen(false)}
              >
                رئيسية</a>
            </Link>
          </li>
          <li className={styles.lidanger}>
            <Link href={"/urgent"}>
              <a className={currentPath === "/urgent" ? styles.lidanger : styles.lidanger} onClick={() => setMobileListOpen(false)}>
                إبلاغ عن شخص تحت الأنقاض
              </a>
            </Link>
          </li>
          <li className={styles.dropdown}>
            <Link href={"/give"}>
              <a className={currentPath === "/give" ? styles.active : ""} onClick={() => setMobileListOpen(false)}>تبرع</a>
            </Link>
            <ul className={styles.subMenu}>
              {tags &&
                tags
                  .filter((t) => t.showInSub)
                  .map((t, idx) => (
                    <Link key={idx} href={`/give?tag=${t.id}`}>
                      <a onClick={() => setMobileListOpen(false)}>{t.tag}</a>
                    </Link>
                  ))}
            </ul>
          </li>
          <li>
            <Link href={"/receive"}>
              <a className={currentPath === "/receive" ? styles.active : ""} onClick={() => setMobileListOpen(false)}>طلب</a>
            </Link>
          </li>

          <li>
            <Link href={"https://syr-shelters.onrender.com/"}>
              <a className={currentPath === "https://syr-shelters.onrender.com/" ? styles.active : ""} onClick={() => setMobileListOpen(false)}>ملاجئ</a>
            </Link>
          </li>

          <li>
            <Link href={"/reclaim"}>
              <a className={currentPath === "/reclaim" ? styles.active : ""} onClick={() => setMobileListOpen(false)}> شكاوي</a>
            </Link>
          </li>
          <li>
            <Link href={"https://earthquake23.info/"}>
              <a className={currentPath === "https://earthquake23.info/" ? styles.active : ""} onClick={() => setMobileListOpen(false)}>البحث عن المفقودين</a>
            </Link>
          </li>
          <li>
            <Link href={"/found"}>
              <a className={currentPath === "/found" ? styles.active : ""} onClick={() => setMobileListOpen(false)}> موجودات</a>
            </Link>
          </li>
          <li>
            <Link href={"/lost"}>
              <a className={currentPath === "/lost" ? styles.active : ""} onClick={() => setMobileListOpen(false)}>مفقودات </a>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

const Nav = () => {
  //all tags and cities from the api
  const [tags, setTags] = useState([]);
  useEffect(() => {
    const func = async () => {
      try {
        const resTags = await axios.get(API_URL + "Tags/getAll");
        setTags(resTags.data);
      } catch (ex) {
        console.error("ex: ", ex);
      }
    };
    func();
  }, []);

  return (
    <>
      <NavDesktop />
      <NavMobile tags={tags} />
    </>
  );
};

export function SiteFooter() {
  return (
    <footer className={styles.myfooter}>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.2/css/all.min.css" />
          <script src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.2/js/all.min.js"></script>
            <Link href={"/privacypolicy"}>
              <a className={styles.myfooter} onClick={() => setMobileListOpen(false)}> سياسة الخصوصية للمبادرة</a>
            </Link>
            <a className={styles.myfb} href="https://www.facebook.com/helpsyr.fb" target="_blank" rel="noopener noreferrer">
        <i className="fab fa-facebook fa-lg" aria-hidden="true"></i>
      </a>
    </footer>
  );
}

export default Nav;
