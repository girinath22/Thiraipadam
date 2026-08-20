import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import VanillaTilt from "vanilla-tilt";
import "./Home.css";

function Home() {
  const tiltRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    VanillaTilt.init(tiltRef.current, {
      max: 15,
      speed: 400,
      glare: true,
      "max-glare": 0.4,
      scale: 1.05,
    });
  }, []);

  return (
    <section className="hero" id="hero">
      <div ref={tiltRef} className="hero-content">
        <h1 className="hero-title">Welcome to Thiraipadam 🎬</h1>
        <p className="hero-subtitle">Buy or Rent Your Favorite Films</p>
        <button className="cta-btn" onClick={() => navigate("/films")}>
          View Films
        </button>
      </div>
    </section>
  );
}

export default Home;