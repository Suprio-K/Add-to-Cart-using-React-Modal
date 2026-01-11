import { useEffect, useState } from "react";

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const addToCart = (product) => {
    const exists = cart.find(item => item.id === product.id);
    if (exists) {
      alert("Item already added to the cart");
    } else {
      setCart([...cart, product]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="flex justify-between items-center bg-blue-600 text-white px-6 py-4">
        <h1 className="text-xl font-bold">Fake Store</h1>
        <button
          onClick={() => setShowCart(true)}
          className="bg-white text-blue-600 px-4 py-1 rounded"
        >
          Cart ({cart.length})
        </button>
      </div>

      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <div
            key={product.id}
            className="bg-white p-4 rounded shadow hover:scale-105 transition"
          >
            <img
              src={product.image}
              alt={product.title}
              className="h-40 mx-auto object-contain"
            />
            <h2 className="text-sm font-semibold mt-2 line-clamp-2">
              {product.title}
            </h2>
            <p className="font-bold mt-1">₹ {product.price}</p>
            <button
              onClick={() => addToCart(product)}
              className="bg-blue-600 text-white w-full mt-3 py-1 rounded"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {showCart && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex justify-center items-center">

          <div className="bg-white w-full h-full md:h-[90%] md:w-[80%] lg:w-[60%] rounded-none md:rounded-2xl flex flex-col overflow-hidden">

            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-xl font-bold">
                🛒 Your Cart ({cart.length})
              </h2>
              <button
                onClick={() => setShowCart(false)}
                className="text-red-500 text-2xl font-bold"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">

              {cart.length === 0 && (
                <p className="text-center text-gray-500 mt-20">
                  Your cart is empty
                </p>
              )}

              {cart.map(item => (
                <div
                  key={item.id}
                  className="flex gap-4 items-center bg-gray-50 p-3 rounded-lg shadow-sm"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-20 w-20 object-contain bg-white p-2 rounded"
                  />

                  <div className="flex-1">
                    <p className="text-sm font-semibold line-clamp-2">
                      {item.title}
                    </p>
                    <p className="font-bold text-blue-600 mt-1">
                      ₹ {item.price}
                    </p>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 text-sm font-semibold"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="border-t p-4">
              <button
                onClick={() => setShowCart(false)}
                className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Continue Shopping
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
