import { useOrders } from "../context/OrderContext";

function ProfilePage() {
  const { orders } = useOrders();

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>My Orders</h2>

      {orders.length === 0 ? (
        <p style={styles.empty}>
          No purchases or rentals yet. Buy or rent a film to see it here.
        </p>
      ) : (
        <div style={styles.list}>
          {orders.map((order) => (
            <div key={order.orderId} style={styles.orderCard}>
              <img src={order.poster} alt={order.title} style={styles.poster} />
              <div style={styles.details}>
                <h3 style={styles.title}>{order.title}</h3>
                <span style={order.type === "Buy" ? styles.buyTag : styles.rentTag}>
                  {order.type}
                </span>
                <p style={styles.amount}>₹{order.amount}</p>
                <p style={styles.date}>Ordered on {order.date}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {  minHeight: "100vh", padding: "90px 20px 40px" },
  heading: { color: "#f5c518", marginBottom: "20px", textAlign: "center" },
  empty: { color: "#aaa", textAlign: "center", marginTop: "40px" },
  list: {
    display: "flex", flexDirection: "column", gap: "14px",
    maxWidth: "500px", margin: "0 auto",
  },
  orderCard: {
    display: "flex", gap: "14px", background: "#ffa80700",
    borderRadius: "10px", padding: "12px", alignItems: "center",
  },
  poster: { width: "60px", height: "85px", objectFit: "cover", borderRadius: "6px" },
  details: { flex: 1 },
  title: { color: "#32f1d8", fontSize: "1rem", margin: "0 0 6px 0" },
  buyTag: {
    background: "#e50914", color: "#fff", fontSize: "0.7rem",
    padding: "2px 8px", borderRadius: "10px", fontWeight: "600",
  },
  rentTag: {
    background: "#333", color: "#fff", fontSize: "0.7rem",
    padding: "2px 8px", borderRadius: "10px", fontWeight: "600",
  },
  amount: { color: "#f5c518", fontWeight: "700", margin: "6px 0 2px" },
  date: { color: "#888", fontSize: "0.8rem", margin: 0 },
};

export default ProfilePage;