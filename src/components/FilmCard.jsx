import { generatePrice } from "../utils/generatePrice";

function FilmCard({ movie }) {
  const { rent, buy } = generatePrice(movie.imdbID);

  return (
    <div style={styles.card}>
      <img src={movie.Poster} alt={movie.Title} style={styles.poster} />
      <div style={styles.info}>
        <h3 style={styles.title}>{movie.Title}</h3>
        <p style={styles.meta}>{movie.Year} • {movie.Genre} • ⭐ {movie.imdbRating}</p>
        <div style={styles.priceRow}>
          <button style={styles.rentBtn}>Rent ₹{rent}</button>
          <button style={styles.buyBtn}>Buy ₹{buy}</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "#1a1a1a",
    borderRadius: "10px",
    overflow: "hidden",
    color: "#fff",
    width: "220px",
  },
  poster: { width: "100%", height: "300px", objectFit: "cover" },
  info: { padding: "10px" },
  title: { fontSize: "0.95rem", margin: "0 0 5px 0", minHeight: "40px" },
  meta: { fontSize: "0.8rem", color: "#aaa", marginBottom: "10px" },
  priceRow: { display: "flex", gap: "8px" },
  rentBtn: {
    flex: 1, padding: "6px", fontSize: "0.8rem",
    background: "#333", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer",
  },
  buyBtn: {
    flex: 1, padding: "6px", fontSize: "0.8rem",
    background: "#e63946", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer",
  },
};

export default FilmCard;