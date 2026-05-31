import Navbar from "../components/Navbar";

function About() {
  return (
    <>
      <Navbar />

      <div className="page-section">
        <h1>Cryptography</h1>

        <p>
          Cryptography is the science of protecting information by transforming
          readable messages into secret coded messages.
        </p>

        <h2>History of Cryptography</h2>

        <ul>
          <li>🏛️ 50 BC - Caesar Cipher</li>
          <p>The Caesar Cipher is one of the oldest and most famous encryption techniques in history. It was developed by Julius Caesar around 50 BC to protect military communications from enemies. The method works by shifting each letter of the alphabet by a fixed number of positions. For example, with a shift of 3, the letter A becomes D, B becomes E, and so on. Although it is considered very simple by modern standards, the Caesar Cipher introduced the fundamental concept of encrypting information to keep messages secure.</p>
          <li>⚙️ 1940 - Enigma Machine</li>
          <p>During World War II, Germany used the Enigma Machine to encrypt military communications. The machine generated millions of possible encryption combinations, making messages extremely difficult to decode. However, a team of mathematicians and codebreakers, including Alan Turing, successfully helped crack the Enigma code, which played a significant role in the Allied victory during the war.</p>
          <li>💻 Modern Encryption</li>
          <p>Modern encryption protects nearly every aspect of our digital lives, including online banking, e-commerce, social media, cloud storage, and messaging applications. Advanced algorithms such as AES (Advanced Encryption Standard) provide strong security and help protect sensitive information from cyber threats and unauthorized access.</p>
        </ul>
      </div>
    </>
  );
}

export default About;