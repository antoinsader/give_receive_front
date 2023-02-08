import Head from "next/head";
import axios from "axios";
import Link from "next/link";
import Header from "../Component/Header/Header";
import {IoDocumentOutline} from 'react-icons/io5'
import {FaShoppingBag, FaNewspaper,FaUserFriends,FaListUl} from 'react-icons/fa'
import { NextSeo } from "next-seo";
import Cards from "../Component/Cards/Cards";
import Details from "../Component/Details/Details";

export default function Home() {
  return (
    <>
    <div className="homeMainDiv" >
      <NextSeo
        title="Syrian GIVE & GET"
        description="Syrian GIVE & GET."
      />
      <div className="homeRoot" style={{backgroundImage: "url('bg.webp')"}}>
        <div className="homeWhiteBg">

        <Header />

        </div>
      </div>

    </div>
    </>
  );
}
