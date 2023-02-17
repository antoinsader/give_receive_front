import Link from "next/link"
import React, { useEffect, useState } from "react"
import styles from './Card.module.css'
const API_URL = 'https://syrgiveapi-test.onrender.com/'
import { BiPhoneCall, BiTrash, BiLike, BiDislike } from "react-icons/bi"
import axios from "axios";

const Card = ({data,type}) => {

  const [isCalledBefore, SetCalledBefore] = useState(false)
  const [isFeedBackedBefore, SetFeedBackedBefore] = useState(false)
  const [FeedBackCount,SetFeedBackCount] = useState(0)
  const [FlagCount,SetFlagCount] = useState(0)
  useEffect(() => {
    const CalledLocalStorageList = JSON.parse(localStorage.getItem('alreadycalledlist')) || []
    const CallObject = CalledLocalStorageList.find(id => id === data._id)
    const FeedBackedLocalStorageList = JSON.parse(localStorage.getItem('feedbackedlist')) || []
    const FeedBackObject = FeedBackedLocalStorageList.find(id => id === data._id)
    SetCalledBefore(!!CallObject)
    SetFeedBackedBefore(!!FeedBackObject)
    SetFeedBackCount(data.feedbacked)
    SetFeedBackCount(data.flagged)
  }, [data._id])

    const FormatDate = (dt) => {
        let date = new Date(dt)
        let options = {weekday: 'long',year: 'numeric',month: 'short',day: 'numeric',hour: 'numeric',minute: 'numeric'}
        let newDate = date.toLocaleString('ar-SY-u-nu-latn', options)
        return newDate
      }
      const UpdateLocalStorage = (local_str)  => {
        const LocalStorageList = JSON.parse(localStorage.getItem(local_str)) || []
        const objectIndex = LocalStorageList.findIndex(id => id === data._id)
        objectIndex !== -1 ? LocalStorageList[objectIndex] = data._id : LocalStorageList.push(data._id)
        localStorage.setItem(local_str, JSON.stringify(LocalStorageList))
      }


      const addFeedback = async () => await axios.post(API_URL + "give/feedback", { _id: data._id }).then(()=>UpdateLocalStorage('feedbackedlist')).then(()=>SetFeedBackedBefore(true)).then(()=>SetFeedBackCount(data.feedbacked + 1))
    
      const addFlag = async () => await axios.post(API_URL + "give/flag", { _id: data._id }).then(()=>UpdateLocalStorage('feedbackedlist')).then(()=>SetFeedBackedBefore(true)).then(()=>SetFlagCount(data.flagged + 1))

     

      const MakeCall = () =>{
        window.location.href = `tel:${data.phoneNumber}`
        SetCalledBefore(true)
        UpdateLocalStorage('alreadycalledlist')
      }

  return (
    <div className={styles.cardContainer}>

        <h2 className={styles.title}>{data.title}</h2>
        <h4 className={styles.city}>{data.city}</h4>
        <p>{data.details}</p>
        <span>{FormatDate(data.createdAt)}</span>
        <ul className={styles.tags}>
        {data.tags.map((tag, index) => (
          <li key={index}>{tag}</li>
        ))}
        </ul>
        <br/>
        <br/>
          {
            type === 'RECIEVE'?(
              <div className={styles.divfeedback}>
                  <button disabled={!isCalledBefore} className={isCalledBefore && !isFeedBackedBefore ? styles.feedbackbtn : styles.feedbackcounter} onClick={isCalledBefore && !isFeedBackedBefore ? () => addFeedback() : () => {}}>
                      <div className={styles.iconsContainer}>
                        <BiLike className={styles.icons} />
                        <div>{FeedBackCount}</div>
                      </div>
                  </button>
                  <button disabled={!isCalledBefore} className={isCalledBefore && !isFeedBackedBefore ? styles.flagbtn : styles.flagcounter} onClick={isCalledBefore && !isFeedBackedBefore ? () => addFlag() : () => {}}>
                      <div className={styles.iconsContainer}>
                          <BiDislike className={styles.icons} />
                          <div>{FlagCount}</div>
                      </div>
                  </button>   
              </div>

            ):(<div></div>)
          }
        

        <button className={styles.call} onClick={()=>MakeCall()}>اتصال <BiPhoneCall /></button>
        <button className={styles.deletebtn}>ازالة<BiTrash /></button>
    </div>
  )
}

export default Card
