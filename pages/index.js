//THIS IS THE MAIN PAGE 
//CONSISTS OF HEADER WHICH IS THE TEXT ON THE FRONT AND THE SUGGESTIONS COMPONENT WHICH IS THE QUICK SEARCH
import { NextSeo } from "next-seo";

import {FaArrowDown} from 'react-icons/fa'

import Header from "../Component/Header/Header";
import Suggestions from "../Component/Suggestions/Suggestions";

export default function Home() {
  return (
    <>
      <div className="homeMainDiv">
        <NextSeo title="Syrian GIVE & GET" description="Syrian GIVE & GET." />
        <div className="homeRoot" style={{ backgroundImage: "url('bg.webp')" }}>
          <div className="homeWhiteBg">
            <Header />
            <div className="scroll-down-arrow-container">
              <FaArrowDown className="scroll-down-arrow" />
            </div>
          </div>
        </div>
        <Suggestions />
        

      </div>
    </>
  );
}
