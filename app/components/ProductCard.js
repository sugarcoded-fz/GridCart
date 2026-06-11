"use client";

import { useCart } from "../layout";

export default function ProductCard() {
  const { addToCart } = useCart();

  const product = {
    title: "Wireless Headphones",
    price: "$59.99",
    description:
      "High-quality wireless headphones with deep bass, noise cancellation, and 20-hour battery life.",
    image:
      "https://images.unsplash.com/photo-1580894894513-541e068a3e2a",
  };

  return (
    <div style={styles.card}>
      <img src={product.image} alt={product.title} style={styles.image} />

      <h2>{product.title}</h2>
      <p style={styles.price}>{product.price}</p>
      <p style={styles.desc}>{product.description}</p>

      <button onClick={addToCart} style={styles.button}>
        Add to Cart
      </button>
    </div>
  );
}

const styles = {
  card: {
    maxWidth: "400px",
    margin: "50px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    textAlign: "center",
  },
  image: {
    width: "100%",
    borderRadius: "10px",
  },
  price: {
    color: "green",
    fontWeight: "bold",
  },
  desc: {
    fontSize: "14px",
    color: "#555",
  },
  button: {
    marginTop: "10px",
    padding: "10px 15px",
    backgroundColor: "black",
    color: "white",
    border: "none",
    cursor: "pointer",
    borderRadius: "5px",
  },
};