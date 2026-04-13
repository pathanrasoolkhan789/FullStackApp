"use client";

import Link from "next/link";

export default function Header() {
  return (
    <div style={{
      display: "flex",
      gap: "20px",
      padding: "10px",
    //   background: "#eee"
    }}>
      <Link href="/">Home</Link>
      <Link href="/login">Login</Link>
      <Link href="/login">About</Link>
    </div>
  );
}