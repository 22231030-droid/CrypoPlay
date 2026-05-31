import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />

      <section className="hero">
        <div className="hero-content">

          <div className="badge">
            CYBERSECURITY LAB
          </div>

          <h1>
            CryptoPlay
          </h1>

          <p>
            Learn, encrypt, decrypt and break
            secret messages using interactive
            cryptography tools.
          </p>

          <Link to="/lab">
          <button className="hero-btn">
            Start Encrypting
          </button>
          </Link>

          <div className="stats">

            <div className="stat-card">
              <h2>3</h2>
              <span>Encryption Methods</span>
            </div>

            <div className="stat-card">
              <h2>100%</h2>
              <span>Interactive</span>
            </div>

            <div className="stat-card">
              <h2>React</h2>
              <span>Powered</span>
            </div>

          </div>

        </div>
      </section>
    </>
  );
}

export default Home;