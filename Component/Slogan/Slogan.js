import Link from "next/link";
import styles from "./Slogan.module.css";
const Slogan = ({ mobile }) => {
  return (
    <div style={mobile ? { flex: 1, textAlign: "center" } : {}}>
      <h1 className={styles.title}>
        <Link href={"/"}>
          <a>
            Syrian <span> GIVE & GET </span>
          </a>
        </Link>
      </h1>
      {mobile ? (
        ""
      ) : (
        <p className={styles.description}>
          {" "}
          تبرع او احصل على المساعدة.
        </p>
      )}
    </div>
  );
};

export default Slogan;
