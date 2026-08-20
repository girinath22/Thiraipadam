import { useState, useEffect, useMemo } from "react";
import FilmCard from "../components/FilmCard";
import { generatePrice } from "../utils/generatePrice";

const API_URL =
  "https://raw.githubusercontent.com/toedter/movies-demo/master/backend/src/main/resources/static/movie-data/movies-250.json";

const PAGE_SIZE = 8;

function Films() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("default"); // "priceLow" | "priceHigh" | "default"
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setMovies(data.movies || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch movies:", err);
        setLoading(false);
      });
  }, []);

  // Sort first, then slice — so "Show More" always reveals the next correct batch
  const sortedMovies = useMemo(() => {
    const copy = [...movies];
    if (sortBy === "priceLow") {
      copy.sort((a, b) => generatePrice(a.imdbID).buy - generatePrice(b.imdbID).buy);
    } else if (sortBy === "priceHigh") {
      copy.sort((a, b) => generatePrice(b.imdbID).buy - generatePrice(a.imdbID).buy);
    }
    return copy;
  }, [movies, sortBy]);

  const visibleMovies = sortedMovies.slice(0, visibleCount);

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
    setVisibleCount(PAGE_SIZE); // reset pagination when sort changes
  };

  if (loading) return <p style={{ color: "#fff", padding: "20px" }}>Loading films...</p>;

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h2 style={{ color: "#fff" }}>Browse Films</h2>
        <select value={sortBy} onChange={handleSortChange} style={styles.select}>
          <option value="default">Sort: Default</option>
          <option value="priceLow">Price: Low to High</option>
          <option value="priceHigh">Price: High to Low</option>
        </select>
      </div>

      <div style={styles.grid}>
        {visibleMovies.map((movie) => (
          <FilmCard key={movie.imdbID} movie={movie} />
        ))}
      </div>

      {visibleCount < sortedMovies.length && (
        <div style={{ textAlign: "center", margin: "30px 0" }}>
          <button
            style={styles.showMoreBtn}
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
          >
            Show More
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { background: "#0f0f0f", minHeight: "100vh", padding: "20px" },
  header: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    marginBottom: "20px", flexWrap: "wrap", gap: "10px",
  },
  select: { padding: "8px", borderRadius: "6px", background: "#1a1a1a", color: "#fff", border: "1px solid #333" },
  grid: { display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center" },
  showMoreBtn: {
    padding: "10px 28px", background: "#e63946", color: "#fff",
    border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "0.95rem",
  },
};

export default Films;