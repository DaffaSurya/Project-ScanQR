"use client"
import { useState } from "react"

export default function CheckinPage() {
const params = new URLSearchParams(window.location.search);
  const token = params.get("token");

  const [nim, setNim] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async () => {
    const res = await fetch(
      "https://script.google.com/macros/s/XXXXX/exec",
      {
        method: "POST",
        body: JSON.stringify({
          token: token,
          nim: nim,
        }),
      }
    );

    const data = await res.json();

    if (data.status === "success") {
      setMsg("Presensi berhasil ✅");
    } else {
      setMsg("Token tidak valid / expired ❌");
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Check-in Presensi</h2>

      <p>Token: {token}</p>

      <input
        placeholder="Masukkan NIM"
        value={nim}
        onChange={(e) => setNim(e.target.value)}
      />

      <br /><br />

      <button onClick={submit}>
        Check-in
      </button>

      <p>{msg}</p>
    </div>
  );
}