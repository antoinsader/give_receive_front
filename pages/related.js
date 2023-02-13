// Constants
import React, { useEffect, useState } from "react";

import axios from "axios";
import { NextSeo } from "next-seo";

import { API_URL } from "../apiConfig";
import Cards from "../Component/Cards/Cards";
import AddPanel from "../Component/AddPanel/AddPanel";

// Component to hold all the related cards based on the users request.
export default function Related({ type, city, tags }) {
  // Array is to store the data that will be shown to the user.
  const [showData, setShowData] = useState([]);
  // Array to save the original data without filters.
  const [original, setOriginal] = useState([]);
  //This to store the items that has been inserted by the same user
  const [prev, setPrev] = useState([]);
  const [alreadyFeedbacked, setAlreadyFeedbacked] = useState([]);
  const [alreadyCalled, setAlreadyCalled] = useState([]);
  // Determine if the request type is a donation or help request.
  const reqType = type === "Donation" ? "give" : "receive";

  // Process the data received by the user and find similar cards to display.
  useEffect(() => {
    (async () => {
      let { data } = await axios.get(API_URL + reqType + "/");
      // Sort the data based on the city the request is based on.
      data = data.map(ele => ele.city === city);
      const prevData = localStorage.getItem(reqType)
        ? JSON.parse(localStorage.getItem(reqType))
        : [];
      setPrev(prevData);

      //This to add the property deletable that can be used to know that the user has inserted this item
      data.forEach((ele) => {
        if (prevData.find((pp) => pp == ele._id)) ele.deletable = true;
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
      setShowData(data);
    })()
  }, [city, reqType]);

  const markCalled = async (id) => {
    alreadyCalled.push(id);
    localStorage.setItem("alreadycalledlist", JSON.stringify(alreadyCalled));
    window.location.reload();
  };

  const addFeedback = async (id) => {
    const { data } = await axios.post(API_URL + `${reqType}/feedback`, {
      _id: id,
    });
    if (data) {
      alreadyFeedbacked.push(id);
      localStorage.setItem("feedbackedlist", JSON.stringify(alreadyFeedbacked));
      window.location.reload();
    }
  };

  const addFlag = async (id) => {
    const { data } = await axios.post(API_URL + `${reqType}/flag`, { _id: id });
    if (data) {
      alreadyFeedbacked.push(id);
      localStorage.setItem("feedbackedlist", JSON.stringify(alreadyFeedbacked));
      window.location.reload();
    }
  };
  return (
    <div style={{ width: "100%" }}>
      {prev && prev.length > 0 ? (
        <p className="notice">
          لديك طلبات عدد : {prev.length} <br></br> اذا تمت التلبية الرجاء
          الإزالة
        </p>
      ) : (
        ""
      )}

      <div className="givePageRoot" style={{}}>
        <div className="cardsGlobalWrapper">
          {showData ? (
            <Cards
              original={original}
              deleteItem={deleteItem}
              addFeedback={addFeedback}
              markCalled={markCalled}
              addFlag={addFlag}
              title={reqType === "Donations" ? "التبرعات المتاحة" : "طلبات من محتاجين للمساعدة"}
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
  )
}