import Link from "next/link";

import Slogan from "../Slogan/Slogan";
import styles from "./Nav.module.css";
import { IoMenu, IoCloseSharp } from "react-icons/io5";
import { useState } from "react";

const NavDesktop = () => (
  <nav className={styles.nav + " " + styles.navDesktop}>
    <Slogan />

    <ul>
      <li>
        <Link href={"/"}> الرئيسية </Link>
      </li>
      <li>
        <Link href={"/give"}> تبرع </Link>
      </li>
      <li>
        <Link href={"/receive"}> طلب </Link>
      </li>
    </ul>
  </nav>
);
const NavMobile = () => {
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
          </li>
          <li>
            <Link href={"/receive"}>
              <a onClick={() => setMobileListOpen(false)}>طلب</a>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

const Nav = () => {
  return (
    <>
      <NavDesktop />
      <NavMobile />
    </>
  );
};

export default Nav;
