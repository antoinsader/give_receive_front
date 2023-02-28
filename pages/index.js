//THIS IS THE MAIN PAGE
//CONSISTS OF HEADER WHICH IS THE TEXT ON THE FRONT AND THE SUGGESTIONS COMPONENT WHICH IS THE QUICK SEARCH
import { NextSeo } from "next-seo";

import { FaArrowDown } from "react-icons/fa";
import Head from 'next/head'

import Header from "../Component/Header/Header";
import Suggestions from "../Component/Suggestions/Suggestions";
import HomeLanding from "../Component/HomeLanding/HomeLanding";

export default function Home() {
  return (
    <>
    <Head>
      <meta property="og:type" content="website" />
      <meta property="og:title" content="Syrian GIVE & RECEIVE" />
      <meta property="og:description" content="هذا الموقع خاص للمساعدة في الربط بين المتطوعين الذين يستطيعون المساعدة والناس البحاجة لها " />
      {<meta property="og:image" content="https://syr.onrender.com/bg.webp" />}
      {<meta property="og:url" content="https://syr.onrender.com" />}
        <NextSeo title="Syrian GIVE & Receive" description="Syrian GIVE & Receive." />
    </Head>

      <div className="homeMainDiv" style={{direction: "rtl"}}>
        {/* <div className="homeRoot" style={{ backgroundImage: "url('bg.webp')" }}>
          <div className="homeWhiteBg">
            <Header />
            <div className="scroll-down-arrow-container">
              <FaArrowDown className="scroll-down-arrow" />
            </div>
          </div>
        </div>
         */}
        <HomeLanding />

        <Suggestions />
      </div>
    </>
  );
}
