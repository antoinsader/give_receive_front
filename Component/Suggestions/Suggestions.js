import React from 'react'
import styles from './Suggestions.module.css';

export default function Suggestions() {
  return (
    <div className={styles.sugs}>
        <h5>بحث تلقائي</h5>
        {suggestions.map((ele,idx) => (
            <div className={styles.sug} key={idx}>
                <div>
                    <h5> {ele.question}</h5>
                </div>
                
                <div style={{display: 'flex'}}>
                    <button className='btn' style={{marginLeft: 7}}>{ele.give}</button>
                    <button className='btn'>{ele.receive}</button>
                </div>
                
            </div> 
        ))}
    </div>
  )
}

//type 1 is for people who wants to give, type 2 is for people who wants to get: 
const suggestions = [
    {id: 1,type: 1, question: "اذا كنت متطوع تريد المساعدة ",give: "اضف خدمتك هنا" ,receive: "ابحث عن حاجة للتطوع"},
    {id: 2,type: 1,  question: "اذا لديك ادوية تستطيع المساهمة بهم ",give: "اضف خدمتك هنا" ,receive: "ابحث عن حاجة للادوية"},
    {id: 3, type: 1,question: "اذا لديك حليب  تستطيع المساهمة به ",give: "اضف خدمتك هنا" ,receive: "ابحث عن حاجة للحليب"},
    {id: 4, type: 1,question: "اذا لديك حرامات  تستطيع المساهمة بهم ",give: "اضف خدمتك هنا" ,receive: "ابحث عن حاجة حرامات"},
    {id: 5, type: 1, question: "اذا لديك سكن  تستطيع  مشاركته ",give: "اضف تفاصيل هنا" ,receive: "ابحث عن حاجة للسكن"},

    {id: 6, type: 2, question: "اذا انت محتاج الى سكن ", give: "ادخل طلبك" , receive: "ابحث عن سكن هنا"},
    {id: 7, type: 2, question: "اذا انت محتاج الى حليب ", give: "ادخل طلبك", receive:"ابحث عن حليب"},
    {id: 8, type: 2, question: "اذا انت محتاج الى ادوية ", give: "ادخل طلبك" , receive: "ابحث عن ادوية"},
]