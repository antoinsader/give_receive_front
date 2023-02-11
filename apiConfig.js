//Change this to false when working with the localhost api and to true before pushing your modifications
export const ONLINE = true;

const env = process.env.abc || 'local';
let API_URLs = "http://localhost:5931/";

if (env === 'production') {
  API_URLs = "https://givereceivesyria.onrender.com/"
} else if (env === 'testing') {
  API_URLs = "https://syrgiveapi-test.onrender.com/"
}

export const API_URL = API_URLs;

//The ids and the tags are connected and if you need to change the structure please leave the id related to the tag 
//because in suggestions we have related for example حرامات to id 1
export const tags = [
  { id: 1, tag: "حرامات", showInSub: true },
  { id: 2, tag: "البسة", showInSub: true },
  { id: 3, tag: "حليب" },
  { id: 4, tag: "حفوضات اطفال" },
  { id: 5, tag: "ماء" },
  { id: 6, tag: "سكن", showInSub: true },
  { id: 7, tag: "مال" },
  { id: 8, tag: "نقل" },
  { id: 9, tag: "غذاء" },
  { id: 10, tag: "ادوية" },
  { id: 11, tag: "فحص زلازل", },
  { id: 12, tag: "متطوعين" },
  { id: 13, tag: "حفاضات للكبار" },
  { id: 14, tag: "فوط صحية نسائية" },
];


//type 1 is for people who wants to give, type 2 is for people who wants to get: 
export const suggestions = [
  { id: 1, type: 1, question: "اذا كنت متطوع تريد المساعدة ", btn: "ابحث عن حاجة للتطوع", link: "/receive?tag=12" },
  { id: 2, type: 2, question: "اذا انت محتاج الى سكن ", btn: "ابحث عن عرض سكن ", link: "/give?tag=6" },
  { id: 3, type: 1, question: "اذا لديك ادوية تستطيع المساهمة بهم ", btn: "ابحث عن حاجة للادوية", link: "/receive?tag=10" },
  { id: 4, type: 2, question: "اذا انت محتاج الى حليب ", btn: "ابحث عن حليب ", link: "/give?tag=3" },
  { id: 5, type: 1, question: "اذا لديك حليب  تستطيع المساهمة به ", btn: "ابحث عن حاجة للحليب", link: "/receive?tag=3" },
  { id: 6, type: 2, question: "اذا انت محتاج الى فحص زلازل ", btn: "ابحث عن عرض مهندسين للفحص ", link: "/give?tag=11" },
  { id: 7, type: 1, question: "اذا لديك حرامات  تستطيع المساهمة بهم ", btn: "ابحث عن حاجة للحرامات", link: "/receive?tag=1" },

]

export const cities = [
  "حلب",
  "حمص",
  "اللاذقية",
  "دمشق",
  "حماة",
  "طرطوس",
  "جبلة",
];
