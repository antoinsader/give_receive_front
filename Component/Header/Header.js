import Link from "next/link";
import React, { useEffect, useState } from "react";
import { BiSearchAlt } from "react-icons/bi";
import styles from "./Header.module.css";
import axios from "axios";
import Card from "../Card/Card";

const API_URL = 'https://syrgiveapi-test.onrender.com/'

const Header = () => {
  const [SearchQuery, SetSearchQuery] = useState("")
  const [DataByQuery,SetDataByQuery] = useState([])
  const HandleSearchBtn = async() =>{
    let search_query = SearchQuery.replace(/\s+/g, "-")
    await axios.get(`${API_URL}receive/${search_query}`).then(res => SetDataByQuery(res.data)).then(()=>SetSearchQuery(""))
  }
  return (
    <div className={styles.header}>
      <div className={styles.img}>
        <h1 className={styles.title}>أعطِ وخذ هو موقع يصل بين من يريد تقديم المساعدة ومن يحتاجها</h1>
        <div class={styles.searchbox} >
          <input type="text" className={styles.inputSearch} value={SearchQuery} onChange={(e)=>SetSearchQuery(e.target.value)} placeholder="Search for..." required/>
          <button className={styles.buttonSearch} onClick={HandleSearchBtn}>
            <BiSearchAlt className={styles.buttonIcon}/>
          </button>
        </div>
      </div>
      <ul className={styles.cards}>
        {DataByQuery.length > 0 ? DataByQuery.map((item) => (<Card key={item._id} data={item} type={"RECIEVE"} /> )) : (<div><p>لا يوجد نتائج </p></div>)}
      </ul>
    </div>
  );
};

export default Header;
