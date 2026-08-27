import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import VanillaTilt from "vanilla-tilt";
import FilmCard from "../components/FilmCard";
import "./Home.css";

const API_URL =
  "https://raw.githubusercontent.com/toedter/movies-demo/master/backend/src/main/resources/static/movie-data/movies-250.json";

// 👇 Edit this list to control exactly which movies show on Home.
// Just paste the imdbID of any movie you want featured.
const FEATURED_IMDB_IDS = [
  "tt0062622", // 2001: A Space Odyssey
  "tt0066921", // clockwork orange
  "tt0093058", // Full Metal Jacket
  "tt1853728", // Django Unchained
  "tt0910970", // Wall-E
];

function Home() {
  const tiltRef = useRef(null);
  const navigate = useNavigate();
  const [featuredMovies, setFeaturedMovies] = useState([]);
  const [loadingFeatured, setLoadingFeatured] = useState(true);

  useEffect(() => {
    VanillaTilt.init(tiltRef.current, {
      max: 15,
      speed: 400,
      glare: true,
      "max-glare": 0.4,
      scale: 1.05,
    });
  }, []);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        const all = data.movies || [];
        // Keep only the movies whose imdbID is in our curated list,
        // and preserve the order of FEATURED_IMDB_IDS.
        const selected = FEATURED_IMDB_IDS
          .map((id) => all.find((movie) => movie.imdbID === id))
          .filter(Boolean);
        setFeaturedMovies(selected);
        setLoadingFeatured(false);
      })
      .catch((err) => {
        console.error("Failed to fetch featured movies:", err);
        setLoadingFeatured(false);
      });
  }, []);

  return (
    <>
      <section className="hero" id="hero">
        <div ref={tiltRef} className="hero-content">
          <h1 className="hero-title">Welcome to Thiraipadam 🎬</h1>
          <p className="hero-subtitle">Buy or Rent Your Favorite Films</p>
          <button className="cta-btn" onClick={() => navigate("/films")}>
            View Films
          </button>
        </div>
      </section>

      <section className="featured-section">
        <h2 className="featured-heading">Featured Films</h2>

        {loadingFeatured ? (
          <p className="featured-status">Loading featured films...</p>
        ) : featuredMovies.length === 0 ? (
          <p className="featured-status">No featured films found.</p>
        ) : (
          <>
            <div className="featured-grid">
              {featuredMovies.map((movie) => (
                <FilmCard key={movie.imdbID} movie={movie} />
              ))}
            </div>
            <div className="view-all-wrap">
              <button className="cta-btn" onClick={() => navigate("/films")}>
                View All Films
              </button>
            </div>
          </>
        )}
      </section>
    </>
  );
}

export default Home;