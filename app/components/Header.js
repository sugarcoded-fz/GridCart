"use client";

import { useCart } from "../layout";

export default function Header() {
  const { cartCount } = useCart();

  return (
    <header style={styles.header}>
      <h2 style={styles.logo}>ShopNow</h2>

      <div style={styles.cart}>
        🛒 Cart: <span style={styles.count}>{cartCount}</span>
      </div>
    </header>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 30px",
    borderBottom: "1px solid #ddd",
    alignItems: "center",
  },
  logo: {
    margin: 0,
  },
  cart: {
    fontSize: "16px",
  },
  count: {
    fontWeight: "bold",
    marginLeft: "5px",
  },
};