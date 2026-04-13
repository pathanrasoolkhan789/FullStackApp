"use client";

import Link from "next/link";
import { useState } from "react";
import Form from 'next/form'

export default function Home() {
  const [message, setMessage] = useState("");
  const [modelOption, setModelOption] = useState("gpt-5-mini");
  const [userQuery, setUserQuery] = useState("");

  const callAPI = async () => {
    try {
      // const res = await fetch("/api/test"); // Next.js API
      const res = await fetch("http://192.168.0.101:8000/test"); // Next.js API
      const data = await res.json();

      if (res.ok) {
        setMessage(`✅ ${data.status}`);
      } else {
        setMessage("❌ API failed");
      }
    } catch (error) {
      setMessage("❌ Error calling API");
    }
  };
  const goForSearch = async () => {
    alert(modelOption + " ---- " + userQuery);
  }
const handleChange = (e: any) => {
    setUserQuery(e.target.value);
  };
const selectedOption = (e: any) => {
  const value = e.target.value;

  setModelOption(value);

  alert(value); // ✅ correct
};
  return (
    <div style={{padding: "20px", alignItems: "center", flexDirection: "column",backgroundColor:"red" }}>
    <div
      style={{
          display: "flex",
          alignItems: "center",     // vertical center
          justifyContent: "center", // center overall
          position: "relative",     // important for left item
        }}>
      <div>
          <h1>Chat Bot</h1>
        </div>
      <div style={{
          position: "absolute",
          right: "20px",
          width: "150px",     // increase width
          height: "45px",     // increase height
        }}>
        <select onChange={selectedOption} style={{ width: "100%", height: "100%" }}>
          <option value="gpt-5-mini">gpt-5-mini</option>
          <option value="gpt-5">gpt-5</option>
          <option value="gpt-5.4">gpt-5.4</option>
        </select>
      </div>      
    </div>

      <Link href="/login">Go to Login</Link>

      <button onClick={callAPI}>
        Call API
      </button>

      <p>{message}</p>

    <div style={{
      display: "flex",
          padding: "20px",    // increase height
        }}>
      <input name="query" onChange={handleChange} />
      <button type="submit" onClick={goForSearch}>
        Submit
      </button>
    </div>
    </div>
  );
}