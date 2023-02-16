import Link from "next/link"
import React, { useEffect, useState } from "react"
import styles from './LatestSection.module.css'
const API_URL = 'https://syrgiveapi-test.onrender.com/'
import { BiPhoneCall, BiTrash, BiLike, BiDislike } from "react-icons/bi"
import axios from "axios";

const LatestSection = ({type,count}) =>{

    const [ListOfData,SetListOfData] = useState([])
    

    return (
        <div>
            <h1>Latest </h1>
        </div>
    )
}
export default LatestSection