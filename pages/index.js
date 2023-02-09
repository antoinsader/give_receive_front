//THIS IS THE MAIN PAGE 
//CONSISTS OF HEADER WHICH IS THE TEXT ON THE FRONT AND THE SUGGESTIONS COMPONENT WHICH IS THE QUICK SEARCH

import Head from "next/head";


import axios from "axios";
import Header from "../Component/Header/Header";


import { NextSeo } from "next-seo";
import Suggestions from "../Component/Suggestions/Suggestions";

export default function Home() {
  return (
    <>
      <div className="homeMainDiv">
        <NextSeo title="Syrian GIVE & GET" description="Syrian GIVE & GET." />
        <div className="homeRoot" style={{ backgroundImage: "url('bg.webp')" }}>
          <div className="homeWhiteBg">
            <Header />
          </div>
        </div>
        <Suggestions />
      </div>
    </>
  );
}
