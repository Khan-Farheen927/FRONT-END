import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import { Link, Outlet, Route, Routes } from "react-router";
import PageNotFound from "./component/PageNotFound";
import Login from "./component/Login";
import DashBoard from "./component/DashBoard";

function Home() {
  return <h1>Home</h1>;
}
function ProductPage() {
  return <h1>Product Page</h1>;
}
function AboutUs() {
  return <h1>About Us</h1>;
}

function Navebar() {
  return (
    <>
      <ul>
        <Link to={"/"}>Home</Link>
        <br />
        <Link to={"/product-page"}>Product Page</Link>
        <br />
        <Link to={"/about-us"}>About Us</Link>
        <br />
        <Link to={"/contact-us"}>Contact Us</Link>
        <br />
        <Link to={"/dashboard"}>Dash Board</Link>
      </ul>
      <Link to={"/login"}>Login</Link>

      <Outlet />
    </>
  );
}

// <ul>
//   <li onClick={}>Home</li>
//   <li>Product Page</li>
//   <li>About Us</li>
// </ul>

//  { page =="home" && <Home/>}
//     { page =="productPage" && <ProductPage/>}
//     { page =="aboutUs" && <AboutUs/>}

function App() {
  const [page, setPage] = useState("home");

  return (
    <Routes>
      <Route path="/" element={<Navebar />}>
        <Route path="/" element={<Home />} />
        <Route path="/product-page/:id" element={<ProductPage />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/dashboard" element={<DashBoard />} />
        <Route path="/contact-us" element={<h1>Contact Us</h1>} />
      </Route>
      <Route path="login" element={<Login/>} />
      <Route path="*" element={<PageNotFound/>} />
    </Routes>
  );
}

export default App;
