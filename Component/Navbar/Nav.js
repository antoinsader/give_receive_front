// Importing necessary modules and components
import { useState, useEffect } from "react";
import Link from "next/link";
import { IoMenu, IoCloseSharp } from "react-icons/io5";
import axios from "axios";
import { useRouter } from "next/router";

import Slogan from "../Slogan/Slogan";
import styles from "./Nav.module.css";
import { API_URL } from "../../apiConfig";
import { key } from "node_env";

// NavDesktop component
const NavDesktop = () => {
  // Get the current path using useRouter hook
  const cardPages = ["reclaim", "found", "lost", "receive", "give"];
  // Render the desktop navigation bar
  const router = useRouter();
  const currentPath = router.pathname;
  return (
    <nav className={styles.nav + " " + styles.navDesktop}>
      <Slogan />
      <ul>

        <li className={currentPath === "/urgent" ? styles.lidanger : styles.lidanger}>
          <Link href={"/urgent"}> إبلاغ عن شخص تحت الأنقاض </Link>
        </li>
        <li className={currentPath === "https://syr-shelters.onrender.com/" ? styles.active : ""}>
          <Link href={"https://syr-shelters.onrender.com/"}> ملاجئ </Link>
        </li>
        <li className={currentPath === "https://earthquake23.info/" ? styles.active : ""}>
          <Link href={"https://earthquake23.info/"}> البحث عن المفقودين </Link>
        </li>

        {cardPages.map((page, key) => (
          //I know this is not working as next standards specify, however I'm unable to debug this for the time being
          <li key={key} className={router.query.cardsPage?.includes(page) ? styles.active : ""}>
            <a href={`/page/${page}`}>{title(page)}</a>
          </li>
        ))}

        <li className={currentPath === "/" ? styles.active : ""}>
          <Link href={"/"}> الرئيسية </Link>
        </li>
      </ul>
    </nav>
  );
}

const title = (page) => {
  switch (page) {
    case 'give':
      return 'تبرع'
    case 'receive':
      return 'طلب'
    case 'found':
      return 'موجودات'
    case 'lost':
      return 'مفقودات'
    case 'reclaim':
      return 'شكاوي'
    default: return 'new page'
  }
}

// NavMobile component
const NavMobile = ({ tags }) => {
  // State to control mobile menu open/close
  const [MobileListOpen, setMobileListOpen] = useState(false);

  // Get the current path using useRouter hook
  const router = useRouter();
  const currentPath = router.pathname;
  const cardPages = ["reclaim", "found", "lost", "receive", "give"];

  // Render the mobile navigation bar
  return (
    <nav key={key} className={styles.navMobile}>
      <IoMenu onClick={() => setMobileListOpen(true)} />
      <Slogan mobile />
      <div className={styles.mobList + " " + (MobileListOpen ? styles.open : "")}>
        <IoCloseSharp className={styles.close} onClick={() => setMobileListOpen(false)} />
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
          {cardPages.map((page, key) => (
            //I know this is not working as next standards specify, however I'm unable to debug this for the time being
            <li key={key} className={router.query.cardsPage?.includes(page) ? styles.active : ""}>
              <a href={`/page/${page}`}>{title(page)}</a>
            {page==='give' ? <ul className={styles.subMenu}>
              {tags &&
                tags
                  .filter((t) => t.showInSub)
                  .map((t, idx) => (
                    <Link key={idx} href={`/page/give?tag=${t.id}`}>
                      <a onClick={() => setMobileListOpen(false)}>{t.tag}</a>
                    </Link>
                  ))}</ul> : ''}
          </li>
          ))}
          <li className={styles.lidanger}>
            <Link href={"/urgent"}>
              <a className={currentPath === "/urgent" ? styles.lidanger : styles.lidanger} onClick={() => setMobileListOpen(false)}>
                إبلاغ عن شخص تحت الأنقاض
              </a>
            </Link>
          </li>
          <li>
            <Link href={"https://syr-shelters.onrender.com/"}>
              <a className={currentPath === "https://syr-shelters.onrender.com/" ? styles.active : ""} onClick={() => setMobileListOpen(false)}>ملاجئ</a>
            </Link>
          </li>
          <li>
            <Link href={"https://earthquake23.info/"}>
              <a className={currentPath === "https://earthquake23.info/" ? styles.active : ""} onClick={() => setMobileListOpen(false)}>البحث عن المفقودين</a>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

// Component for displaying the navigation bar
const Nav = () => {
  // State variables for all tags from the API
  const [tags, setTags] = useState([]);
  const [tagsNotAdded, setTagsNotAdded] = useState(true);
  const router = useRouter();

  // Function for fetching tags from the API when tagsNotAdded is true
  useEffect(() => {
    const func = async () => {
      try {
        const resTags = await axios.get(API_URL + "Tags/getAll");
        setTags(resTags.data);
        setTagsNotAdded(false);
      } catch (ex) {
        console.error("ex: ", ex);
      }
    };
    if (tagsNotAdded) func();
  }, []);

  // Render the desktop and mobile navigation bars
  return (
    <>
      <NavDesktop />
      <NavMobile tags={tags} />
    </>
  );
};

// Component for displaying the site footer
export function SiteFooter() {
  return (

    <footer className={styles.myfooter}>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.2/css/all.min.css" />
      <script src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.2/js/all.min.js"></script>
      <div className={styles.socialButtons}>
        <a className={styles.myfb} href="https://www.facebook.com/helpsyr.fb" target="_blank" rel="noopener noreferrer">
          <i className="fab fa-facebook fa-lg" aria-hidden="true"></i>
        </a>
      </div>

      <div className={styles.footerContainer}>
        <Link href={"/privacypolicy"}>
          <a className={styles.footerLink} onClick={() => setMobileListOpen(false)}> سياسة الخصوصية للمبادرة</a>
        </Link>
      </div>
    </footer>
  );
}



export default Nav;
