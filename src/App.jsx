
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import About from "./pages/About";
import { CartProvider } from "./contexts/CartContext";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import Services from "./pages/Services";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Terms from "./pages/Terms";
import OrderHistory from "./pages/OrderHistory";
import Admin from "./pages/Admin";

function App() {
  const currentPath = window.location.pathname;

  return (
    <CartProvider>
      {currentPath === "/shop" ? (
        <Shop />
      ) : currentPath === "/cart" ? (
        <Cart />
      ) : currentPath === "/checkout" ? (
        <Checkout />
      ) : currentPath === "/order-confirmation" ? (
        <OrderConfirmation />
      ) : currentPath === "/about" ? (
        <About />
      ) : currentPath === "/contact" ? (
        <Contact />
      ) : currentPath === "/faq" ? (
        <FAQ />
      ) : currentPath === "/services" ? (
        <Services />
      ) : currentPath === "/signup" ? (
        <Signup />
      ) : currentPath === "/login" ? (
        <Login />
      ) : currentPath === "/profile" ? (
        <Profile />
      ) : currentPath === "/terms" ? (
        <Terms />
      ) : currentPath === "/order-history" ? (
        <OrderHistory />
      ) : currentPath === "/admin" ? (
        <Admin />
      ) : (
        <Home />
      )}
    </CartProvider>
  );
}

export default App;