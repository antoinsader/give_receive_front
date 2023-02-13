import Link from "next/link";

import styles from "./Header.module.css";

const Header = () => {
  return (
    <div className={styles.header}>
      <h1 className={styles.title}>
      أعطِ وخذ هو موقع يصل بين من يريد تقديم المساعدة ومن يحتاجها
        </h1>
      <p className={styles.description}>
      إذا كنت متبرعاً لديك خياران: إما الضغط على زر (تبرع) لتضيف الخدمة التي تريد التبرع بها، أو الضغط على (طلب) لتبحث عن طلب تستطيع تلبيته.


        </p>
      <p className={styles.description}>
      إذا كنت محتاجاً لديك خياران: إما الضغط على زر(طلب) لتطلب خدمة ما، أو الضغط على زر (تبرع) لتبحث عن متبرع يلبي طلبك.


        </p>
      <div style={{ display: "flex" }}>
        <Link href="/give">
          <button className={"btn " + styles.btn}> تبرع</button>
        </Link>
        <Link href="/receive">
          <button className={"btn " + styles.btn}> طلب</button>
        </Link>
      </div>
    </div>
  );
};

export default Header;
