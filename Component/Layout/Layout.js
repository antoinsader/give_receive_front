import Nav from "../Navbar/Nav";

import styles from "./Layout.module.css";
const Layout = ({ children }) => {
  return (
    <>
      <Nav />
      <div className={styles.container} >
        <main className={styles.main}>
          {children}</main>
      </div>
    </>
  );
};

export default Layout;
