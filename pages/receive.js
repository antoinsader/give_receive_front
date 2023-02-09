import React, { useEffect, useState } from "react";

import axios from "axios";
import { NextSeo } from "next-seo";

import { API_URL } from "../apiConfig";
import Cards from "../Component/Cards/Cards";
import AddPanel from "../Component/AddPanel/AddPanel";

export default function Receive() {
  //The first array is to store the data that will be shown to the user, the second array is to save the original data without filters.
  const [showData, setShowData] = useState([]);
  const [original, setOriginal] = useState([]);

  //This to store the items that has been inserted by the same user
  const [prev, setPrev] = useState([]);

  //This is triggered at first load to get data from the API
  useEffect(() => {
    const func = async () => {
      let { data } = await axios.get(API_URL + "receive/");
      //sort the data based on the date of creation
      data = data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      const prevData = localStorage.getItem("receive")
        ? JSON.parse(localStorage.getItem("receive"))
        : [];
      setPrev(prevData);

      //This to add the property deletable that can be used to know that the user has inserted this item
      data.forEach((ele) => {
        if (prevData.find((pp) => pp == ele._id)) ele.deletable = true;
      });

      setOriginal(data);
      setShowData(data);
    };
    func();
  }, []);

  //This when the user delete an item, the front make a request to the back so that the back will mark the item as finished and not show it again
  const deleteItem = async (id) => {
    const prevData = localStorage.getItem("receive")
      ? JSON.parse(localStorage.getItem("receive"))
      : [];
    const newStrg = prev.filter((el) => el != id);
    localStorage.setItem("receive", JSON.stringify(newStrg));
    if (prevData.find((ee) => ee == id)) {
      const { data } = await axios.post(API_URL + "receive/delete", {
        _id: id,
      });
      if (data) {
        //reload page
        window.location.reload();
      }
    }
  };

  const addFeedback = async (id) => {
    const prevData = localStorage.getItem("receive")
      ? JSON.parse(localStorage.getItem("receive"))
      : [];
    if (prevData.find((ee) => ee == id)) {
      const { data } = await axios.post(API_URL + "receive/feedback", { _id: id });
      if (data) {
        window.location.reload();
      }
    }
  };

  const addFlag = async (id) => {
    const prevData = localStorage.getItem("receive")
      ? JSON.parse(localStorage.getItem("receive"))
      : [];
    if (prevData.find((ee) => ee == id)) {
      const { data } = await axios.post(API_URL + "receive/flag", { _id: id });
      if (data) {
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
        <NextSeo title="Syrian Give & Receive " />

        <div className="addPanelWrap" style={{}}>
          <AddPanel receive />
        </div>

        <div className="cardsGlobalWrapper">
          {showData ? (
            <Cards
              original={original}
              deleteItem={deleteItem}
              addFeedback={addFeedback}
              addFlag={addFlag}
              title="طلبات من محتاجين للمساعدة"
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
