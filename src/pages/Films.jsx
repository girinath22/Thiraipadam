import { useState, useEffect, useMemo } from "react";
import FilmCard from "../components/FilmCard";
import { generatePrice } from "../utils/generatePrice";

const API_URL =
  "https://raw.githubusercontent.com/toedter/movies-demo/master/backend/src/main/resources/static/movie-data/movies-250.json";

const PAGE_SIZE = 8;

function Films() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("default");
  const [searchTerm, setSearchTerm] = useState("");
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

  // Filter by search term first
  const filteredMovies = useMemo(() => {
    if (!searchTerm.trim()) return movies;
    return movies.filter((movie) =>
      movie.Title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [movies, searchTerm]);

  // Then sort the filtered result
  const sortedMovies = useMemo(() => {
    const copy = [...filteredMovies];

    switch (sortBy) {
      case "priceLow":
        copy.sort((a, b) => generatePrice(a.imdbID).buy - generatePrice(b.imdbID).buy);
        break;
      case "priceHigh":
        copy.sort((a, b) => generatePrice(b.imdbID).buy - generatePrice(a.imdbID).buy);
        break;
      case "ratingHigh":
        copy.sort((a, b) => parseFloat(b.imdbRating) - parseFloat(a.imdbRating));
        break;
      case "ratingLow":
        copy.sort((a, b) => parseFloat(a.imdbRating) - parseFloat(b.imdbRating));
        break;
      case "yearNewest":
        copy.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
        break;
      case "yearOldest":
        copy.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));
        break;
      default:
        break;
    }

    return copy;
  }, [filteredMovies, sortBy]);

  const visibleMovies = sortedMovies.slice(0, visibleCount);

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
    setVisibleCount(PAGE_SIZE);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setVisibleCount(PAGE_SIZE); // reset pagination on new search too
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
          <option value="ratingHigh">IMDb Rating: High to Low</option>
          <option value="ratingLow">IMDb Rating: Low to High</option>
          <option value="yearNewest">Year: Newest First</option>
          <option value="yearOldest">Year: Oldest First</option>
        </select>
      </div>

      <input
        type="text"
        placeholder="Search films by title..."
        value={searchTerm}
        onChange={handleSearchChange}
        style={styles.searchBar}
      />

      {sortedMovies.length === 0 ? (
        <p style={{ color: "#aaa", textAlign: "center", marginTop: "40px" }}>
          No films found for "{searchTerm}".
        </p>
      ) : (
        <div style={styles.grid}>
          {visibleMovies.map((movie) => (
            <FilmCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}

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
  page: { background: "#0f0f0f", minHeight: "100vh", padding: "90px 20px 40px" },
  header: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    marginBottom: "16px", flexWrap: "wrap", gap: "10px",
  },
  select: { padding: "8px", borderRadius: "6px", background: "#1a1a1a", color: "#fff", border: "1px solid #333" },
  searchBar: {
  width: "100%",
  maxWidth: "400px",
  padding: "10px 14px",
  borderRadius: "8px",
  border: "1px solid #333",
  background: "#1a1a1a",
  color: "#fff",
  fontSize: "0.95rem",
  marginBottom: "24px",
  display: "block",
  margin: "0 auto 24px",   // centers it horizontally
  textAlign: "center",      // centers the typed text/placeholder too
},
  grid: { display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center" },
  showMoreBtn: {
    padding: "10px 28px", background: "#e50914", color: "#fff",
    border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "0.95rem",
  },
};

export default Films;