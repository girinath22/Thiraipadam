// Generates a consistent buy/rent price from the movie's imdbID
export function generatePrice(imdbID) {
  let hash = 0;
  for (let i = 0; i < imdbID.length; i++) {
    hash = imdbID.charCodeAt(i) + ((hash << 5) - hash);
  }
  const rentPrice = 40 + (Math.abs(hash) % 60);   // ₹40 - ₹99
  const buyPrice = rentPrice + 100 + (Math.abs(hash) % 100); // always higher
  return { rent: rentPrice, buy: buyPrice };
}