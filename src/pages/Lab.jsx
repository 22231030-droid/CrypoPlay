import { useState } from "react";
import Navbar from "../components/Navbar";

function Lab() {
  const [message, setMessage] = useState("");
  const [shift, setShift] = useState(3);
  const [result, setResult] = useState("");

  function caesarEncrypt(text, shiftNumber) {
    return text
      .split("")
      .map((char) => {
        if (char >= "A" && char <= "Z") {
          return String.fromCharCode(
            ((char.charCodeAt(0) - 65 + shiftNumber) % 26) + 65
          );
        }

        if (char >= "a" && char <= "z") {
          return String.fromCharCode(
            ((char.charCodeAt(0) - 97 + shiftNumber) % 26) + 97
          );
        }

        return char;
      })
      .join("");
  }

  function handleEncrypt() {
    setResult(caesarEncrypt(message, Number(shift)));
  }

  function handleDecrypt() {
    setResult(caesarEncrypt(message, 26 - Number(shift)));
  }

  function handleBase64() {
    setResult(btoa(message));
  }

  return (
    <>
      <Navbar />

      <div className="page-section">
        <h1>Encryption Lab</h1>
        <p>
          Type a message, choose a method, and see how encryption transforms it.
        </p>

        <div className="lab-box">
          <label>Secret Message</label>
          <textarea
            placeholder="Example: HELLO PROFESSOR"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <label>Caesar Shift</label>
          <input
            type="number"
            value={shift}
            onChange={(e) => setShift(e.target.value)}
          />

          <div className="lab-buttons">
            <button onClick={handleEncrypt}>Encrypt Caesar</button>
            <button onClick={handleDecrypt}>Decrypt Caesar</button>
            <button onClick={handleBase64}>Encode Base64</button>
          </div>

          <h2>Result</h2>
          <div className="result-box">
            {result || "Your encrypted message will appear here..."}
          </div>
        </div>
      </div>
    </>
  );
}

export default Lab;