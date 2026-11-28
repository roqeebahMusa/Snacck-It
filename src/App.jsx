// import Home from "./pages/Home";

// function App() {
//   return <Home />;
// }

// export default App;


// import Home from "./pages/Home";
// import Shop from "./pages/Shop";
// import { CartProvider } from "./contexts/CartContext";

// function App() {
//   const currentPath = window.location.pathname;

//   return (
//     <CartProvider>
//       {currentPath === "/shop" ? <Shop /> : <Home />}
//     </CartProvider>
//   );
// }

// export default App;


// import Home from "./pages/Home";
// import Shop from "./pages/Shop";
// import Cart from "./pages/Cart";
// import { CartProvider } from "./contexts/CartContext";

// function App() {
//   const currentPath = window.location.pathname;

//   return (
//     <CartProvider>
//       {currentPath === "/shop" ? (
//         <Shop />
//       ) : currentPath === "/cart" ? (
//         <Cart />
//       ) : (
//         <Home />
//       )}
//     </CartProvider>
//   );
// }

// export default App;


// import Home from "./pages/Home";
// import Shop from "./pages/Shop";
// import Cart from "./pages/Cart";
// import Checkout from "./pages/Checkout";
// import { CartProvider } from "./contexts/CartContext";

// function App() {
//   const currentPath = window.location.pathname;

//   return (
//     <CartProvider>
//       {currentPath === "/shop" ? (
//         <Shop />
//       ) : currentPath === "/cart" ? (
//         <Cart />
//       ) : currentPath === "/checkout" ? (
//         <Checkout />
//       ) : (
//         <Home />
//       )}
//     </CartProvider>
//   );
// }

// export default App;



// import Home from "./pages/Home";
// import Shop from "./pages/Shop";
// import Cart from "./pages/Cart";
// import Checkout from "./pages/Checkout";
// import OrderConfirmation from "./pages/OrderConfirmation";
// import { CartProvider } from "./contexts/CartContext";

// function App() {
//   const currentPath = window.location.pathname;

//   return (
//     <CartProvider>
//       {currentPath === "/shop" ? (
//         <Shop />
//       ) : currentPath === "/cart" ? (
//         <Cart />
//       ) : currentPath === "/checkout" ? (
//         <Checkout />
//       ) : currentPath === "/order-confirmation" ? (
//         <OrderConfirmation />
//       ) : (
//         <Home />
//       )}
//     </CartProvider>
//   );
// }

// export default App;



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
import Terms from "./pages/Terms";
// import "./supabaseTest";
// import "./supabaseTest";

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
      ) : currentPath === "/terms" ? (
      <Terms />
      ) : (
      <Home />
)}
    </CartProvider>
  );
}

export default App;