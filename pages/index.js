//THIS IS THE MAIN PAGE
//CONSISTS OF HEADER WHICH IS THE TEXT ON THE FRONT AND THE SUGGESTIONS COMPONENT WHICH IS THE QUICK SEARCH
import { NextSeo } from "next-seo";

import { FaArrowDown } from "react-icons/fa";
import Head from 'next/head'

import Header from "../Component/Header/Header";
import Suggestions from "../Component/Suggestions/Suggestions";
import LatestSection from "../Component/LatestSection/LatestSection";
export default function Home() {
  return (
    <>
    <Head>
      <meta property="og:type" content="website" />
      <meta property="og:title" content="Syrian GIVE & RECEIVE" />
      <meta property="og:description" content="هذا الموقع خاص لمساعدة الربط بين المتطوعين الذين لديهم خدمة ليعرضوها والناس في حاجة خدمة " />
      {/* <meta property="og:image" content="https://example.com/your-image.jpg" /> */}
      <meta property="og:url" content="https://syr.onrender.com" />
    </Head>

      <div className="homeMainDiv">
        <NextSeo title="Syrian GIVE & Receive" description="Syrian GIVE & Receive." />
        <Header />
        <hr/>
        <LatestSection type={"GIVE"} count={10} />
      </div>
    </>
  );
}
