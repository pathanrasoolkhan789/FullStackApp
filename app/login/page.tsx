import Link from "next/link";

export default function Login() {
  return (
<div style={{ backgroundColor: "green" }}>
  
  <div
    style={{
      display: "flex",
      alignItems: "center",     // vertical center
      justifyContent: "center", // center overall
      position: "relative",     // important for left item
      backgroundColor: "red",
    }}
  >
    
    {/* LEFT SIDE BUTTON */}
    <div style={{ position: "absolute", right: "20px" }}>
      <h2>side button 🔐</h2>
    </div>

    {/* CENTER CONTENT */}
    <div>
      <h1>Login Page 🔐</h1>
    </div>

  </div>

  <Link href="/">Go to Home</Link>
</div>
  );
}