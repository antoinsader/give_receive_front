//In this code, we have two components: navdesktop and navmobile

import { useState, useEffect } from "react";
import Link from "next/link";
import { IoMenu, IoCloseSharp } from "react-icons/io5";
import axios from "axios";

import Slogan from "../Slogan/Slogan";
import styles from "./Nav.module.css";
import { API_URL } from "../../apiConfig";

const NavDesktop = () => (
  <nav className={styles.nav + " " + styles.navDesktop}>
    <Slogan />
    <ul>
      <li className={styles.lidanger}>
        <Link href={"/urgent"}> إبلاغ عن شخص تحت الأنقاض </Link>
      </li>
      <li>
        <Link href={"/reclaim"}> شكاوي </Link>
      </li>
      <li>
        <Link href={"https://syr-shelters.onrender.com/"}> ملاجئ </Link>
      </li>
      <li>
        <Link href={"https://earthquake23.info/"}> البحث عن المفقودين </Link>
      </li>
      <li>
        <Link href={"/found"}> موجودات </Link>
      </li>
      <li>
        <Link href={"/lost"}> مفقودات </Link>
      </li>
      <li>
        <Link href={"/give"}> تبرع </Link>
      </li>
      <li>
        <Link href={"/receive"}> طلب </Link>
      </li>
      <li>
        <Link href={"/"}> الرئيسية </Link>
      </li>
    </ul>
  </nav>
);

const NavMobile = ({ tags }) => {
  const [MobileListOpen, setMobileListOpen] = useState(false);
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
            <Link href={"/"} onClick={() => setMobileListOpen(false)}>
              <a onClick={() => setMobileListOpen(false)}>رئيسية</a>
            </Link>
          </li>
          <li>
            <Link href={"/give"} onClick={() => setMobileListOpen(false)}>
              <a onClick={() => setMobileListOpen(false)}>تبرع</a>
            </Link>
            <ul className={styles.subMenu}>
              {tags &&
                tags
                  .filter((t) => t.showInSub)
                  .map((t, idx) => (
                    <Link
                      key={idx}
                      href={`/give?tag=${t.id}`}
                      onClick={() => setMobileListOpen(false)}
                    >
                      <a onClick={() => setMobileListOpen(false)}>{t.tag}</a>
                    </Link>
                  ))}
            </ul>
          </li>
          <li>
            <Link href={"/receive"}>
              <a onClick={() => setMobileListOpen(false)}>طلب</a>
            </Link>
          </li>

          <li>
            <Link
              href={"https://syr-shelters.onrender.com/"}
              onClick={() => setMobileListOpen(false)}
            >
              <a onClick={() => setMobileListOpen(false)}>ملاجئ</a>
            </Link>
          </li>

          <li>
            <Link href={"/reclaim"} onClick={() => setMobileListOpen(false)}>
              <a onClick={() => setMobileListOpen(false)}> شكاوي</a>
            </Link>
          </li>
          <li>
            <Link href={"https://earthquake23.info/"}>
              <a onClick={() => setMobileListOpen(false)}>
              البحث عن المفقودين

              </a>

            </Link>
          </li>
          <li>
            <Link href={"/found"}>
              <a onClick={() => setMobileListOpen(false)}> موجودات</a>
            </Link>
          </li>
          <li>
            <Link href={"/lost"}>
              <a onClick={() => setMobileListOpen(false)}>مفقودات </a>
            </Link>
          </li>

          <li className={styles.lidanger}>
            <Link href={"/urgent"}>
              <a onClick={() => setMobileListOpen(false)}>
                إبلاغ عن شخص تحت الأنقاض
              </a>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

const Iframe = () => {
  return (
    <iframe src="https://www.example.com/" width="100%" height="100%"></iframe>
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

export default Nav;
