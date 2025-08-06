import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";

import imageone from '../images/one.png'
import imagetwo from '../images/two.png'
import imagethree from '../images/three.png'

function ProductPage() {
  const [showForm, setShowForm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [customerName, setCustomerName] = useState("");
  const [quantity, setQuantity] = useState("");

  const bottomProducts = [
    {
      id: 1,
      name: "Sony Bravia 4K TV",
      price: 1200,
      image: imageone,
    },
    {
      id: 2,
      name: "Samsung QLED TV",
      price: 1100,
      image: imagetwo,
    },
    {
      id: 3,
      name: "LG NanoCell TV",
      price: 1000,
      image: imagethree,
    },
    {
      id: 4,
      name: "TCL Android TV",
      price: 850,
      image: imagetwo,
    },
    {
      id: 5,
      name: "Panasonic Smart TV",
      price: 900,
      image: imageone,
    },
    {
      id: 6,
      name: "Hisense ULED TV",
      price: 750,
      image: imagethree,
    },
  ];

  const handleAddToCart = (product) => {
    setSelectedProduct(product);
    setShowForm(true);
  };

  const handleBack = () => {
    setShowForm(false);
    setSelectedProduct(null);
    setCustomerName("");
    setQuantity("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Order placed for ${selectedProduct.name}.\nCustomer: ${customerName}\nQuantity: ${quantity}`);
    handleBack(); // Reset and go back
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      {/* Header */}
      <header className="bg-white shadow p-4 flex justify-between items-center">
        <NavLink to="/" className="text-2xl font-bold text-red-500">
          TV Collection
        </NavLink>
      </header>

      <main className="p-6">
        {/* Main Featured Product */}
        {!showForm && (
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <img
                src={imageone}
                alt="LG TV"
                className="w-full rounded shadow"
              />
            </div>

            <div>
              <h1 className="text-3xl font-bold mb-2">LG C2 42 4K OLED EVO TV</h1>
              <p className="text-sm text-gray-600 mb-4">WEBOS | CINEMA HDR</p>
              <ul className="list-disc pl-5 text-sm mb-4">
                <li>α9 Gen5 AI Processor</li>
                <li>100% Color Fidelity</li>
                <li>Hands-free Voice Control</li>
              </ul>
              <p className="text-red-500 text-xl font-bold mb-2">$0</p>
              <button
                onClick={() =>
                  handleAddToCart({
                    id: 999,
                    name: "LG C2 42 OLED TV",
                    price: 0,
                  })
                }
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Add to Cart
              </button>
            </div>
          </div>
        )}

        {/* Form after Add to Cart */}
        {showForm && selectedProduct && (
          <div className="bg-white p-6 rounded shadow max-w-md mx-auto mt-10">
            <h2 className="text-2xl font-bold mb-4">Order Form</h2>
            <p className="mb-2">
              <strong>Product:</strong> {selectedProduct.name}
            </p>
            <p className="mb-4">
              <strong>Price:</strong> ${selectedProduct.price}
            </p>
            <form onSubmit={handleSubmit}>
              <label className="block mb-2">
                Quantity:
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="border px-2 py-1 w-full mt-1"
                  required
                />
              </label>
              <label className="block mb-4">
                Your Name:
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="border px-2 py-1 w-full mt-1"
                  required
                />
              </label>
              <button
                type="submit"
                className="bg-green-500 text-white px-4 py-2 rounded mr-4"
              >
                Submit Order
              </button>
              <button
                type="button"
                onClick={handleBack}
                className="text-red-500 underline text-sm"
              >
                ← Back
              </button>
            </form>
          </div>
        )}

        {/* Bottom Products Grid (Always Visible) */}
        <div className="mt-10">
          <h3 className="text-xl font-bold mb-4">Other Products</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {bottomProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white p-4 rounded shadow flex flex-col items-center"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-32 h-32 object-cover mb-4"
                />
                <h4 className="font-semibold">{product.name}</h4>
                <p className="text-red-500 font-bold">${product.price}</p>
                <button
                  onClick={() => handleAddToCart(product)}
                  className="mt-2 bg-red-500 text-white px-3 py-1 rounded"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center p-4 mt-10">
        &copy; {new Date().getFullYear()} TV Store. All rights reserved.
      </footer>
    </div>
  );
}

export default ProductPage;
