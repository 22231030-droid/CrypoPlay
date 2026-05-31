import { useState } from "react";
import Navbar from "../components/Navbar";

function Attack() {
  const [cipherText, setCipherText] = useState("");
  const [attempts, setAttempts] = useState([]);
  const [isRunning, setIsRunning] = useState(false);

  function caesarDecrypt(text, shiftNumber) {
    return text
      .split("")
      .map((char) => {
        if (char >= "A" && char <= "Z") {
          return String.fromCharCode(
            ((char.charCodeAt(0) - 65 - shiftNumber + 26) % 26) + 65
          );
        }

        if (char >= "a" && char <= "z") {
          return String.fromCharCode(
            ((char.charCodeAt(0) - 97 - shiftNumber + 26) % 26) + 97
          );
        }

        return char;
      })
      .join("");
  }

  function startAttack() {
    setAttempts([]);
    setIsRunning(true);

    let key = 1;
    const results = [];

    const interval = setInterval(() => {
      const decrypted = caesarDecrypt(cipherText, key);

      results.push({
        key: key,
        text: decrypted,
      });

      setAttempts([...results]);

      key++;

      if (key > 25) {
        clearInterval(interval);
        setIsRunning(false);
      }
    }, 300);
  }

  return (
    <>
      <Navbar />

      <div className="page-section">
        <h1>Brute Force Attack Simulator</h1>

        <p>
          Enter a Caesar-encrypted message and watch the system try every
          possible key until it reveals possible original messages.
        </p>

        <div className="lab-box">
          <label>Encrypted Message</label>

          <textarea
            placeholder="Example: KHOOR SURIHVVRU"
            value={cipherText}
            onChange={(e) => setCipherText(e.target.value)}
          />

          <button
            className="attack-btn"
            onClick={startAttack}
            disabled={isRunning || cipherText.trim() === ""}
          >
            {isRunning ? "Attacking..." : "Start Brute Force Attack"}
          </button>

          <h2>Attack Attempts</h2>

          <div className="attempts-box">
            {attempts.length === 0 ? (
              <p>No attempts yet...</p>
            ) : (
              attempts.map((attempt) => (
                <div className="attempt-card" key={attempt.key}>
                  <span>Key {attempt.key}</span>
                  <p>{attempt.text}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Attack;