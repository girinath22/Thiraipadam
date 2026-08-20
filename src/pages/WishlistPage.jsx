import { useWishlist } from "../context/WishlistContext";
import FilmCard from "../components/FilmCard";

function WishlistPage() {
  const { wishlist } = useWishlist();

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>My Wishlist</h2>

      {wishlist.length === 0 ? (
        <p style={styles.empty}>No films added yet. Tap the ♡ on any film to save it here.</p>
      ) : (
        <div style={styles.grid}>
          {wishlist.map((movie) => (
            <FilmCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { background: "#0f0f0f", minHeight: "100vh", padding: "90px 20px 40px" },
  heading: { color: "#fff", marginBottom: "20px" },
  empty: { color: "#aaa" },
  grid: { display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center" },
};

export default WishlistPage;