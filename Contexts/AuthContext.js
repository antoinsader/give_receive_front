import { createContext, useEffect, useState } from "react";
import Cookies from 'js-cookie'
import axios from "axios";
import { API_URL } from "../apiConfig";


export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState();

  useEffect(() => {
    const fn = async() => {
      const tkn = Cookies.get('tkn');
      if(!tkn){
        const {data} = await axios.get(`${API_URL}token/getToken`);
        Cookies.set('tkn', data.token, { expires: 2 });
        setToken(data.token);
      }else{
        Cookies.set('tkn', tkn, { expires: 2 });

        setToken(tkn);
      }
    }
    fn();
  }, [token]);

  return (
    <AuthContext.Provider
      value={{
        token,
        setToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

//The ids and the tags are connected and if you need to change the structure please leave the id related to the tag
//because in suggestions we have related for example حرامات to id 1

//type 1 is for people who wants to give, type 2 is for people who wants to get:
const sugDraft = [
  {
    id: 1,
    type: 1,
    question: "SUG_GIVE_VOLUNTEER1",
    btn: "SUG_GIVE_VOLUNTEER2",
    link: "/page/receive?tag=12",
  },
  {
    id: 2,
    type: 2,
    question: "SUG_REC_SHELTER1",
    btn: "SUG_REC_SHELTER2",
    link: "/page/give?tag=6",
  },
  {
    id: 3,
    type: 1,
    question: "SUG_GIVE_MED1",
    btn: "SUG_GIVE_MED2",
    link: "/page/receive?tag=10",
  },
  {
    id: 4,
    type: 2,
    question: "SUG_REC_MILK1",
    btn: "SUG_REC_MILK2",
    link: "/page/give?tag=3",
  },
  {
    id: 5,
    type: 1,
    question: "SUG_GIVE_MILK1",
    btn: "SUG_GIVE_MILK2",
    link: "/page/receive?tag=3",
  },
  {
    id: 6,
    type: 2,
    question: "SUG_REC_EARTH1",
    btn: "SUG_REC_EARTH2",
    link: "/page/give?tag=11",
  },
];
