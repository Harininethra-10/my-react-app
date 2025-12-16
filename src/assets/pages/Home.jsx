const products = [
  { id: 1, name: "Men T-Shirt", price: 499, img: "https://via.placeholder.com/200" },
  { id: 2, name: "Women Dress", price: 899, img: "https://via.placeholder.com/200" },
  { id: 3, name: "Smart Watch", price: 1999, img: "https://via.placeholder.com/200" },
  { id: 4, name: "Running Shoes", price: 1499, img: "https://via.placeholder.com/200" },
];

export default function Home({ addToCart, search }) {
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="hero">
        <h1>Big Deals 🔥</h1>
        <p>Up to 60% OFF on Top Brands</p>
        <button>Shop Now</button>
      </div>

      <div className="products">
        {filtered.length === 0 && (
          <p style={{ gridColumn: "1/-1", textAlign: "center" }}>
            No products found
          </p>
        )}

        {filtered.map((p) => (
          <div className="card" key={p.id}>
            <img src={p.img} alt={p.name} />
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <button onClick={() => addToCart(p)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
