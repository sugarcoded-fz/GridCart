# 🛍️ GridCart – E-Commerce Product Page

This project is a modern and responsive e-commerce product page built using **Next.js** and **Tailwind CSS** as part of my internship assessment for **SoftGrid**.

---

## 🚀 Features

* 🧾 Clean product layout (image, title, price, description)
* 🛒 Add to Cart functionality
* 🔢 Dynamic cart count in navbar
* ✅ “Added to Cart” feedback per product
* 🎯 Individual product state handling
* 💅 Modern UI with Tailwind CSS
* ✨ Smooth hover and transition effects

---

## 🛠️ Tech Stack

* **Next.js (App Router)**
* **React (Hooks & Context API)**
* **Tailwind CSS**

---

## 📂 Project Structure

```
/app
 ├── layout.js        # Global layout + Cart Context
 ├── page.js          # Main page
/components
 ├── ProductCard.js  # Individual product UI & state
 ├── ProductList.js  # Product grid
 ├── Header.js  # Header
```

---

## ⚙️ How It Works

* Each product is rendered dynamically from a data array
* “Add to Cart” updates a global cart count using Context API
* Each product card maintains its own state for UI feedback
* Tailwind is used for responsive and modern styling

---

## 📸 Preview

https://grid-cart-fz.vercel.app/

---

## 🧪 Installation

```bash
git clone https://github.com/your-username/gridcart.git
cd gridcart
npm install
npm run dev
```

---

## 🎯 Objective

The goal of this project was to demonstrate:

* Component-based architecture
* State management in React
* Clean and scalable UI design
* Real-world e-commerce interaction patterns

---

## 🙌 Acknowledgment

This project was created as part of the **SoftGrid Internship Task 1**.

---

## 📌 Author

**Fatima Zafar**
Gujranwala, Pakistan
Aspiring Full Stack Developer 🚀
