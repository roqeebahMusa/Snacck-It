
import { useState } from "react";
import "./Shop.css";
import Navbar from "./Navbar";
import { useCart } from "../contexts/CartContext";

const products = [
  {
    id: 1,
    name: "Chin Chin",
    category: "Crunchy Snacks",
    price: 2500,
    image: "https://egunsifoods.com/cdn/shop/articles/Chin_Chin_2100x.jpg?v=1639595235",
  },
  {
    id: 2,
    name: "Meat Pie",
    category: "Pastries",
    price: 1500,
    image: "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/nigerian_meat_pie.jpg",
  },
  {
    id: 3,
    name: "Doughnuts",
    category: "Pastries",
    price: 1200,
    image: "https://images.deliveryhero.io/image/talabat/MenuItems/Glazed_Ring639147802296768112.png",
  },
  {
    id: 4,
    name: "Chocolate Cookies",
    category: "Sweet Treats",
    price: 1800,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600",
  },
  {
    id: 5,
    name: "Plantain Chips",
    category: "Crunchy Snacks",
    price: 2000,
    image: "https://cdn.faire.com/fastly/df4c05dde0c1f098cd5de8fb5370416efeb11c62d5e8db05e2bacb1819790061.jpeg?fit=bounds&format=jpg&height=630&width=1200",
  },
  {
    id: 6,
    name: "Puff Puff",
    category: "Sweet Treats",
    price: 1000,
    image: "https://images.squarespace-cdn.com/content/v1/5adb300670e8023e613254a6/1f4b1720-370b-4e5d-add4-3fa118dbcd45/66a5e0b570c21e2bf42404c6aa782e31-800x800.jpg",
  },
  {
    id: 7,
    name: "Sausage Roll",
    category: "Pastries",
    price: 1300,
    image: "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/nigerian_sausage_roll.jpg",
  },
  {
    id: 8,
    name: "Popcorn",
    category: "Crunchy Snacks",
    price: 1500,
    image: "https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=600",
  },
];

const categories = [
  "All",
  "Crunchy Snacks",
  "Pastries",
  "Sweet Treats",
];

function Shop() {
  const { cartItems, setItemQuantity } = useCart();

  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      activeCategory === "All" ||
      product.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Navbar />

      <div className="shop-page">

        {/* Shop Heading */}
        <section className="shop-hero">
          <p className="shop-tag">A WORLD OF DELICIOUS TREATS</p>
          <h1>Explore Our Snacks</h1>
          <p>
            Find your favourites, discover new treats
            and enjoy every bite.
          </p>
        </section>

        {/* Shop Products */}
        <section className="shop-products-section">

          {/* Search */}
          <div className="shop-search">
            <input
              type="text"
              placeholder="Search for your favourite snack..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          {/* Categories */}
          <div className="category-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category ? "active" : ""
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Product Count */}
          <div className="shop-results-heading">
            <h2>Our Snacks</h2>
            <p>{filteredProducts.length} products</p>
          </div>

          {/* Product Grid */}
          <div className="product-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => {
                const quantity =
                  cartItems.find(
                    (item) => item.id === product.id
                  )?.quantity || 0;

                return (
                  <div className="product-card" key={product.id}>

                    <div className="product-image">
                      <img
                        src={product.image}
                        alt={product.name}
                      />
                    </div>

                    <div className="product-details">
                      <p className="product-category">
                        {product.category}
                      </p>

                      <h3>{product.name}</h3>

                      <div className="product-bottom">
                        <span className="product-price">
                          ₦{product.price.toLocaleString("en-NG")}
                        </span>

                        <div className="quantity-selector">
                          <button
                            className="quantity-btn"
                            onClick={() =>
                              setItemQuantity(product, quantity - 1)
                            }
                            aria-label={`Decrease ${product.name} quantity`}
                            disabled={quantity === 0}
                          >
                            −
                          </button>

                          <span>{quantity}</span>

                          <button
                            className="quantity-btn"
                            onClick={() =>
                              setItemQuantity(product, quantity + 1)
                            }
                            aria-label={`Increase ${product.name} quantity`}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                  </div>
                );
              })
            ) : (
              <p className="no-products">
                No snacks found. Try another search.
              </p>
            )}
          </div>

        </section>
      </div>
    </>
  );
}

export default Shop;