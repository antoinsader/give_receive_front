import Link from "next/link";
import { IoArrowForwardOutline, IoGlobeOutline } from "react-icons/io5";

import styles from "./Header.module.css";

const Header = () => {
  return (
    <div className={styles.header} >
      <h1 className={styles.title}>
        {" "}
      اعطي وخذ هو موقع يساعد لجمع الافراد التي تريد المساعدة مع الافراد التي تحتاج المساعدة
      </h1>
      <p className={styles.description}>
اذا كنت متبرع    لديك خيارين: اما الضغط على الزر تبرع لكي تضيف الخدمة التي تريد التبرع بها او الدخول على طلب والبحث عن خدمة يطلبها منك احد      </p>
<p className={styles.description}>
      اما اذا كنت محتاج لديك خيارين: اما الضغط على زر الطلب لكي تستطيع طلب خدمة او الدخول على تبرع والبحث عن رقم متبرع
      </p>
      <div style={{ display: "flex" }}>
        <Link href="/give">
          <button className={"btn " + styles.btn}>
            {" "}
            تبرع
          </button>
          
        </Link>
        <Link href="/receive">

        <button className={"btn " + styles.btn}>
            {" "}
            طلب
          </button>
</Link>          

        
      </div>
    </div>
  );
};

export default Header;
