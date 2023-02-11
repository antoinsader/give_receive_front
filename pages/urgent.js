import React, { useState } from 'react';
import axios from "axios";

import { API_URL } from "../apiConfig";
import UrgentTimer from '../Component/UrgentTimer/UrgentTimer';
import UrgentTimerSy from '../Component/UrgentTimer/UrgentTimerSy';

const initialData = [
  { id: 1, name: 'John Doe', city:'', info:'', contact: 'john@example.com' },
  { id: 2, name: 'Jane Doe', city:'', info:'', contact: 'jane@example.com' },
];

  const getdata = async () => {
    let { data } = await axios.get(API_URL + "urgent/");
  }
  getdata();

function AddData({ data, setData }) {
  const [newData, setNewData] = useState({ name: '', contact: '', city:'', info:'' });

  const handleChange = (event) => {
    setNewData({ ...newData, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setData([...data, { id: data.length + 1, ...newData }]);
    setNewData({ name: '', contact: '', city:'', info:''  });
  };


  return (
    <form onSubmit={handleSubmit} className="tablertl">
      <input
        type="name"
        name="name"
        placeholder="الإسم"
        value={newData.name}
        onChange={handleChange}
      />
      <input
        type="contact"
        name="contact"
        placeholder="هاتف"
        value={newData.contact}
        onChange={handleChange}
      />
       <input
        type="city"
        name="city"
        placeholder="المدينة"
        value={newData.contact}
        onChange={handleChange}
      />
       <input
        type="info"
        name="info"
        placeholder="معلومات إضافية"
        value={newData.contact}
        onChange={handleChange}
      />
      <button type="submit">إضافة</button>
    </form>
  );
}

function DataTable({ data }) {
  return (
    <table className="tablertl">
      <thead>
        <tr>
          <th>#</th>
          <th>الإسم</th>
          <th>المدينة</th>
          <th>هاتف</th>
          <th>معلومات إضافية</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.id}>
            <td>{item.id}</td>
            <td>{item.name}</td>
            <td>{item.city}</td>
            <td>{item.contact}</td>
            <td>{item.info}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function Home() {
  const [data, setData] = useState(initialData);

  return (
    <div className='tablertl'>
      <UrgentTimerSy></UrgentTimerSy>
      <AddData data={data} setData={setData} />
      <DataTable data={data} />
      <UrgentTimer></UrgentTimer>
    </div>
  );
}
