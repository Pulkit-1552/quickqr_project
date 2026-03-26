import React, { useState } from 'react'
import { QRCodeCanvas } from "qrcode.react";
import "./style.css";

const App = () => {
  const [link, setLink] = useState("");
  const [input, setInput] = useState("");

  function generateQr() {
    setLink(input);
  }

  function downloadQR() {
  const canvas = document.getElementById("qrCode");
  const url = canvas.toDataURL("image/png");

  const a = document.createElement("a");
  a.href = url;
  console.log(url);
  a.download = "qr-code.png";
  a.click();
}
  return (
    <div className="container">
      <div className="card">
        <h1 className="title">QuickQR</h1>

        <input
          placeholder="Enter your URL..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={generateQr}>Generate</button>

        {link && (
          <div className="qr-container">
            <QRCodeCanvas id="qrCode" value={link} />
            <button onClick={downloadQR}>Download QR</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default App;