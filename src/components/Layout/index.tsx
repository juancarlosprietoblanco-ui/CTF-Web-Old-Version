import React from "react";
import { Outlet, Link } from "react-router-dom";
import Footer from "../Footer";

const Layout = () => {
  return (
    <>
      {/* <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/PoliticaDeCookies">Politica de cookies</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </nav> */}
      <Outlet />
      <Footer />
    </>
  );
};

export default Layout;
