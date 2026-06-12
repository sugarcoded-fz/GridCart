import ProductCard from "./ProductCard";


const products = [
  {
    id: 1,
    title: "Wireless Headphones",
    price: 59.99,
    image: "wirelessHeadphones.jpg",
  },
  {
    id: 2,
    title: "Smart Watch",
    price: 89.99,
    image: "smartWatch.jpg",
  },
  {
    id: 3,
    title: "Bluetooth Speaker",
    price: 39.99,
    image: "bluetoothSpeaker.jpg",
  },
  {
    id: 4,
    title: "Gaming Mouse",
    price: 29.99,
    image: "gamingMouse.jpg",
  },
  {
    id: 5,
    title: "Mechanical Keyboard",
    price: 79.99,
    image: "mechanicalKeyboard.jpg",
  },
  {
    id: 6,
    title: "Laptop Stand",
    price: 24.99,
    image: "laptopStand.jpg",
  },
  {
    id: 7,
    title: "USB-C Hub",
    price: 34.99,
    image: "usb-cHub.jpg",
  },
  {
    id: 8,
    title: "Portable SSD",
    price: 119.99,
    image: "portTableSSD.jpg",
  },
  {
    id: 9,
    title: "4K Monitor",
    price: 299.99,
    image: "4k-monitor.jpg",
  }
];

export default function ProductList() {

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 grid sm:grid-cols-2 md:grid-cols-3 gap-8">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}