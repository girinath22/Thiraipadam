import { useNavigate } from "react-router-dom";
import { generatePrice } from "../utils/generatePrice";
import { useWishlist } from "../context/WishlistContext";
import "./FilmCard.css";

function FilmCard({ movie }) {
  const navigate = useNavigate();
  const { rent, buy } = generatePrice(movie.imdbID);
  const { isWishlisted, toggleWishlist } = useWishlist();
  const wishlisted = isWishlisted(movie.imdbID);

  const handlePayment = (type, amount) => {
    navigate(`/payment/${movie.imdbID}`, {
      state: { title: movie.Title, poster: movie.Poster, type, amount },
    });
  };

  return (
    <div className="film-card" style={styles.card}>
      <div className="poster-img-wrap" style={styles.posterWrap}>
        <img
          className="poster-img"
          src={movie.Poster}
          alt={movie.Title}
          style={styles.poster}
        />
        <span style={styles.ratingBadge}>⭐ {movie.imdbRating}</span>
        <span style={styles.yearBadge}>{movie.Year}</span>
        <button
          style={{ ...styles.wishlistBtn, color: wishlisted ? "#e50914" : "#fff" }}
          onClick={() => toggleWishlist(movie)}
          aria-label="Toggle wishlist"
        >
          {wishlisted ? "💛" : "🖤"}
        </button>
      </div>
      <div style={styles.info}>
        <h3 style={styles.title}>{movie.Title}</h3>
        <p style={styles.meta}>{movie.Genre}</p>
        <div style={styles.priceRow}>
          <button style={styles.rentBtn} onClick={() => handlePayment("Rent", rent)}>
            Rent ₹{rent}
          </button>
          <button style={styles.buyBtn} onClick={() => handlePayment("Buy", buy)}>
            Buy ₹{buy}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: { background: "#1a1a1a", borderRadius: "10px", overflow: "hidden", color: "#fff", width: "220px" },
  posterWrap: { position: "relative" },
  poster: { width: "100%", height: "300px", objectFit: "cover", display: "block" },
  ratingBadge: { position: "absolute", top: "8px", left: "8px", background: "rgba(0,0,0,0.75)", padding: "3px 8px", borderRadius: "5px", fontSize: "0.75rem", fontWeight: "600" },
  yearBadge: { position: "absolute", top: "8px", right: "8px", background: "rgba(230,57,70,0.9)", padding: "3px 8px", borderRadius: "5px", fontSize: "0.75rem", fontWeight: "600" },
  wishlistBtn: {
    position: "absolute", bottom: "8px", right: "8px",
    background: "rgba(0,0,0,0.6)", border: "none", borderRadius: "50%",
    width: "34px", height: "34px", fontSize: "1.3rem", cursor: "pointer",
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  info: { padding: "10px" },
  title: { fontSize: "0.95rem", margin: "0 0 5px 0", minHeight: "40px" },
  meta: { fontSize: "0.8rem", color: "#aaa", marginBottom: "10px" },
  priceRow: { display: "flex", gap: "8px" },
  rentBtn: { flex: 1, padding: "6px", fontSize: "0.8rem", background: "#333", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" },
  buyBtn: { flex: 1, padding: "6px", fontSize: "0.8rem", background: "#e50914", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" },
};

export default FilmCard;