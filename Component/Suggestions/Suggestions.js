//THIS COMPONENT LIST THE SUGGESTIONS AND GIVE THE ABILITY TO THE USER TO CHOOSE ONE OF THE SUGGESTIONS AND OPEN THE LINK

import React from "react";
import Link from "next/link";
import styles from "./Suggestions.module.css";

//The ids and the tags are connected and if you need to change the structure please leave the id related to the tag
//because in suggestions we have related for example حرامات to id 1

//type 1 is for people who wants to give, type 2 is for people who wants to get:
export const suggestions = [
  {
    id: 1,
    type: 1,
    question: "أنت متطوع تريد المساعدة",
    btn: "ابحث عن حاجة إلى متطوعين",
    link: "/page/receive?tag=12",
  },
  {
    id: 2,
    type: 2,
    question: "أنت بحاجة إلى سكن",
    btn: "ابحث عن عرض سكن",
    link: "/page/receive?tag=6",
  },
  {
    id: 3,
    type: 1,
    question: "لديك أدوية تريد التبرع بها ",
    btn: "ابحث عن حاجة إلى أدوية",
    link: "/page/receive?tag=10",
  },
  {
    id: 4,
    type: 2,
    question: "أنت بحاجة إلى الحليب ",
    btn: "ابحث عن حليب",
    link: "/page/receive?tag=3",
  },
  {
    id: 5,
    type: 1,
    question: "لديك حليب تستطيع التبرع به ",
    btn: "ابحث عن حاجة إلى الحليب",
    link: "/page/give?tag=3",
  },
  {
    id: 6,
    type: 2,
    question: "منزلك بحاجة إلى فحص زلازل ",
    btn: "ابحث عن مهندسين مختصّين",
    link: "/page/receive?tag=11",
  },
  {
    id: 7,
    type: 1,
    question: "لديك بطانيات تريد التبرع بها ",
    btn: "ابحث عن حاجة إلى بطانيات",
    link: "/page/give?tag=1",
  },
];

export default function Suggestions() {
  return (
    <div className={styles.sugs}>
      <h5>الخدمات الشائعة</h5>
      <div className={styles.questions}>
      {suggestions.map((ele, idx) => (
        <div className={styles.sug} key={idx}>
          <div>
            <h5> {ele.question}</h5>
          </div>

          <Link href={ele.link}>
            <div className={styles.btn}>{ele.btn}</div>
          </Link>
        </div>
      ))}
    </div>
    </div>
  );
}
