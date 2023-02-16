//COMMENTS EXIST IN THE RECEIVE.JS BECAUSE  THEY ARE SO SIMILLAR

import React, { useState, useEffect } from "react";
import axios from "axios";
import { NextSeo } from "next-seo";

import { API_URL } from "../apiConfig";
import Cards from "../Component/Cards/Cards";
import AddPanel from "../Component/AddPanel/AddPanel";

export default function Give({ tags, cities }) {
  const [showData, setShowData] = useState([]);
  const [original, setOriginal] = useState([]);
  const [prev, setPrev] = useState([]);
  const [alreadyFeedbacked, setAlreadyFeedbacked] = useState([]);
  const [alreadyCalled, setAlreadyCalled] = useState([]);
  const [myCount, setMyCount] = useState(0);

  useEffect(() => {
    const func = async () => {
      let { data } = await axios.get(API_URL + "give/");
      data = data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      var mycount = 0;

      const prevData = localStorage.getItem("give")
        ? JSON.parse(localStorage.getItem("give"))
        : [];
      setPrev(prevData);
      data.forEach((ele) => {
        if (prevData.find((pp) => pp == ele._id)) ele.deletable = true;
        ele.isFeedbackable = false;
      });
      const alreadyCalledData = localStorage.getItem("alreadycalledlist")
        ? JSON.parse(localStorage.getItem("alreadycalledlist"))
        : new Array();
      setAlreadyCalled(alreadyCalledData);
      Array.isArray(alreadyCalledData)
        ? alreadyCalledData.forEach((e) => {
          data.forEach((ele) => {
            if (ele._id == e) ele.isFeedbackable = true;
          });
        })
        : {};
      const alreadyFeedbackedData = localStorage.getItem("feedbackedlist")
        ? JSON.parse(localStorage.getItem("feedbackedlist"))
        : new Array();
      setAlreadyFeedbacked(alreadyFeedbackedData);
      Array.isArray(alreadyFeedbackedData)
        ? alreadyFeedbackedData.forEach((e) => {
          data.forEach((ele) => {
            if (ele._id == e) ele.isFeedbackable = false;
          });
        })
        : {};
      setOriginal(data);
      setMyCount(mycount)
      setShowData(data);
    };
    func();
  }, []);
  const deleteItem = async (id) => {
    const { data } = await axios.post(API_URL + "give/delete", { _id: id });
    const newStrg = prev.filter((el) => el != id);
    localStorage.setItem("give", JSON.stringify(newStrg));
    if (data) {
      window.location.reload();
    }
  };

  const markCalled = async (id) => {
    alreadyCalled.push(id);
    localStorage.setItem("alreadycalledlist", JSON.stringify(alreadyCalled));
    window.location.reload();
  };

  const addFeedback = async (id) => {
    const { data } = await axios.post(API_URL + "give/feedback", { _id: id });
    if (data) {
      alreadyFeedbacked.push(id);
      localStorage.setItem("feedbackedlist", JSON.stringify(alreadyFeedbacked));
      window.location.reload();
    }
  };

  const addFlag = async (id) => {
    const { data } = await axios.post(API_URL + "give/flag", { _id: id });
    if (data) {
      alreadyFeedbacked.push(id);
      localStorage.setItem("feedbackedlist", JSON.stringify(alreadyFeedbacked));
      window.location.reload();
    }
  };

  return (
    <div style={{ width: "100%" }}>
      {prev && myCount > 0 ? (
        <p className="notice">
          لديك عروض عدد : {myCount} <br></br> اذا نفذت الكمية الرجاء الإزالة
        </p>
      ) : (
        ""
      )}

      <div className="givePageRoot" style={{}}>
        <NextSeo title="Syrian GIVE & Receive " />
        <div className="addPanelWrap" style={{}}>
          <AddPanel tags={tags} cities={cities} give />
        </div>

        <div className="cardsGlobalWrapper">
          {showData ? (
            <Cards
              original={original}
              title="التبرعات المتاحة"
              deleteItem={deleteItem}
              addFeedback={addFeedback}
              addFlag={addFlag}
              markCalled={markCalled}
              alreadyFeedbacked={alreadyFeedbacked}
              showData={showData}
              setShowData={setShowData}
              tags={tags}
              center
            />
          ) : (
            <p> الرجاء الانتظار !</p>
          )}
        </div>
      </div>
    </div>
  );
}

export async function getStaticProps() {
  let tags = [];
  let cities = [];
  try{
    const resTags = await axios.get(API_URL + "Tags/getByType/giveAndReceive");
    tags = resTags.data;
    const resCities = await axios.get(API_URL + "City/getAll");
    cities = resCities.data;

  }catch{}
  
  
  return {
    props: {
      tags,
      cities,
    },
  };
}

