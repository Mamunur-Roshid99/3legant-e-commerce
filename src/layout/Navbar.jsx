import React from "react";
import { IoSearch } from "react-icons/io5";
import { VscAccount } from "react-icons/vsc";
import { FiShoppingBag } from "react-icons/fi";
import SideMenu from "../components/SideMenu";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const location = useLocation();
  const { derived } = useCart();
  const cartCount = derived?.distinctCount || 0;

  return (
    <div className="py-4 sticky top-0 bg-white z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-12 lg:px-30">
        <div className="flex items-center justify-between">
          {/* logo */}
          <div>
            <h1 className="font-bold text-2xl lg:text-3xl">3legant.</h1>
          </div>
          {/* links */}
          <ul className="hidden lg:flex items-center gap-8 font-medium">
            <li
              className={`cursor-pointer duration-300 ${
                location.pathname === "/"
                  ? "text-(--secondary)"
                  : "hover:text-(--secondary)"
              }`}
            >
              <Link to="/">Home</Link>
            </li>
            <li
              className={`cursor-pointer duration-300 ${
                location.pathname === "/shop"
                  ? "text-(--secondary)"
                  : "hover:text-(--secondary)"
              }`}
            >
              <Link to="/shop">Shop</Link>
            </li>
            <li
              className={`cursor-pointer duration-300 ${
                location.pathname === "/product"
                  ? "text-(--secondary)"
                  : "hover:text-(--secondary)"
              }`}
            >
              <Link to="/product">Product</Link>
            </li>
            <li
              className={`cursor-pointer duration-300 ${
                location.pathname === "/contactus"
                  ? "text-(--secondary)"
                  : "hover:text-(--secondary)"
              }`}
            >
              <Link to="/contactus">Contact Us</Link>
            </li>
          </ul>
          {/* icons */}
          <div className="flex items-center gap-4">
            {/* search */}
            <div className="size-6">
              <IoSearch className="w-full h-full" />
            </div>
            {/* account */}
            <div className="size-6">
              <VscAccount className="w-full h-full" />
            </div>
            {/* Cart */}
            <Link to="/cart" className="flex items-center gap-1">
              <div className="size-6">
                <FiShoppingBag className="w-full h-full" />
              </div>
              <h1 className="bg-black text-white font-semibold rounded-full size-5 flex items-center justify-center text-xs">
                {cartCount}
              </h1>
            </Link>
            {/* menu */}
            <div className="lg:hidden">
              <SideMenu />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
