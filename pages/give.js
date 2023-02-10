//COMMENTS EXIST IN THE RECEIVE.JS BECAUSE  THEY ARE SO SIMILLAR

import React, { useState, useEffect } from "react";
import axios from "axios";
import { NextSeo } from "next-seo";

import { API_URL } from "../apiConfig";
import Cards from "../Component/Cards/Cards";
import AddPanel from "../Component/AddPanel/AddPanel";

export default function Give() {
  const [showData, setShowData] = useState([]);
  const [original, setOriginal] = useState([]);
  const [prev, setPrev] = useState([]);
  const [hideFFButtons, setHideFFButtons] = useState([]);
  const [alreadyCalled, setAlreadyCalled] = useState([]);

  useEffect(() => {
    const func = async () => {
      let { data } = await axios.get(API_URL + "give/");
      data = data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

      const prevData = localStorage.getItem("give")
        ? JSON.parse(localStorage.getItem("give"))
        : [];
        setPrev(prevData);
        data.forEach((ele) => {
          if (prevData.find((pp) => pp == ele._id)) ele.deletable = true;
          ele.isFeedbackable = false
        });

        const alreadyCalledData = localStorage.getItem("alreadycalledlist")
        ? JSON.parse(localStorage.getItem("alreadycalledlist"))
        : new Array();
        setAlreadyCalled(alreadyCalledData)
        Array.isArray(alreadyCalledData) ?
        alreadyCalledData.forEach((hid) => {
          data.forEach((ele) => {
            if (ele._id == hid) ele.isFeedbackable = true
          });
        }) : "";

      const hideFFButtonsData = localStorage.getItem("feedbackedlist")
        ? JSON.parse(localStorage.getItem("feedbackedlist"))
        : new Array();
        setHideFFButtons(hideFFButtonsData);
      Array.isArray(hideFFButtonsData) ?
      hideFFButtonsData.forEach((hid) => {
        data.forEach((ele) => {
          if (ele._id == hid) ele.isFeedbackable = false
        });
      }) : "";
      

      setOriginal(data);

      setShowData(data);
      
    };
    func();
  }, []);
  const deleteItem = async (id) => {
    const prevData = localStorage.getItem("give")
      ? JSON.parse(localStorage.getItem("give"))
      : [];
    if (prevData.find((ee) => ee == id)) {
      const { data } = await axios.post(API_URL + "give/delete", { _id: id });
      const newStrg = prev.filter((el) => el != id);
      localStorage.setItem("give", JSON.stringify(newStrg));

      if (data) {
        window.location.reload();
      }
    }
  };

  const markCalled = async (id) => {
    alreadyCalled.push(id)
    localStorage.setItem("alreadycalledlist", JSON.stringify(alreadyCalled))
    window.location.reload();
  };
  
  const addFeedback = async (id) => {
    const prevData = localStorage.getItem("give")
      ? JSON.parse(localStorage.getItem("give"))
      : [];
      const ee = prevData.find((ee) => ee == id)
      if (ee) {
      const { data } = await axios.post(API_URL + "give/feedback", { _id: id });
      if (data) {
        hideFFButtons.push(id)
        localStorage.setItem("feedbackedlist", JSON.stringify(hideFFButtons))
        window.location.reload();
      }
    }
  };

  const addFlag = async (id) => {
    const prevData = localStorage.getItem("give")
      ? JSON.parse(localStorage.getItem("give"))
      : [];
    const ee = prevData.find((ee) => ee == id)
    if (ee) {
      const { data } = await axios.post(API_URL + "give/flag", { _id: id });
      if (data) {
        hideFFButtons.push(id) 
        localStorage.setItem("feedbackedlist", JSON.stringify(hideFFButtons))
        window.location.reload();
      }
    }
  };

  return (
    <div style={{ width: "100%" }}>
      {prev && prev.length > 0 ? (
        <p className="notice">
          من قبل، قمت باضافة {prev.length} طلب، اذا تمت التلبية الرجاء ازالته
        </p>
      ) : (
        ""
      )}

      <div className="givePageRoot" style={{}}>
        <NextSeo title="Syrian GIVE & GET " />
        <div className="addPanelWrap" style={{}}>
          <AddPanel />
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
              hideFFButtons={hideFFButtons}
              showData={showData}
              setShowData={setShowData}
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
