import { useState } from "react";
import Navbar from "../components/Navbar";

function Contact() {
  const [message, setMessage] = useState("");

  function encodeMessage(text) {
    if (text.trim() === "") {
      return "Your encoded message will appear here...";
    }

    return btoa(text);
  }

  return (
    <>
      <Navbar />

      <div className="page-section">
        <h1>Secure Contact</h1>

        <p>
          Send feedback, report bugs, or suggest new encryption features for CryptoPlay.
        </p>

        <div className="contact-box">
          <label>Your Name</label>
          <input type="text" placeholder="Enter your name" />

          <label>Email</label>
          <input type="email" placeholder="example@email.com" />

          <label>Message Type</label>
          <select>
            <option>Bug Report</option>
            <option>Feature Suggestion</option>
            <option>General Feedback</option>
          </select>

          <label>Your Message</label>
          <textarea
            placeholder="Write your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button className="hero-btn">Send Secure Message</button>

          <h2>Encoded Preview</h2>
          <div className="result-box">
            {encodeMessage(message)}
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;