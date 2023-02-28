
// In order to expose a variable to the browser you have to prefix the variable with NEXT_PUBLIC_. :

export const API_URL = process.env.API_URL;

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
