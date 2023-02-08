import React, { useEffect, useState } from "react";

import axios from "axios";
import { NextSeo } from "next-seo";

import { API_URL } from "../apiConfig";
import Cards from "../Component/Cards/Cards";
import AddPanel from "../Component/AddPanel/AddPanel";

export default function Receive({ data }) {
  const [showData, setShowData] = useState([]);
  const [original, setOriginal] = useState([]);

  const [prev, setPrev] = useState([]);

  useEffect(() => {
    const func = async () => {
      let { data } = await axios.get(API_URL + "receive/");
      data = data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      console.log("data: ", data);

      const prevData = localStorage.getItem("receive")
        ? JSON.parse(localStorage.getItem("receive"))
        : [];
      setPrev(prevData);

      data.forEach((ele) => {
        if (prevData.find((pp) => pp == ele._id)) ele.deletable = true;
      });
      setOriginal(data);

      setShowData(data);
    };
    func();
  }, []);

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
          {showData  ? (
            <Cards
            original={original}
              deleteItem={deleteItem}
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
