import React from "react";
import { FaInstagram } from "react-icons/fa";
import { FiFacebook } from "react-icons/fi";
import { FiYoutube } from "react-icons/fi";
import {
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaCcApplePay,
} from "react-icons/fa6";

const navLinks = [
  "Home",
  "Shop",
  "Product",
  "Articles",
  "Contact Us",
];

const infoLinks = [
  "Shipping Policy",
  "Return & Refund",
  "Support",
  "FAQs",
];

const Footer = () => {
  return (
    <footer className="bg-(--text-black) text-white pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-12 lg:px-24">
        {/* Top content */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-14 pb-14 border-b border-(--text-gray)">
          {/* Brand */}
          <div>
            <h2 className="text-3xl font-medium mb-7">3legant.</h2>
            <div className="text-sm text-(--text-white) mb-4">
              <p>More than just a game.</p>
              <p>It&apos;s a lifestyle.</p>
            </div>
            <div className="flex items-center gap-3 text-lg">
              <FaInstagram className="cursor-pointer hover:text-(--secondary) text-(--text-white) transition-colors" />
              <FiFacebook className="cursor-pointer hover:text-(--secondary)  text-(--text-white) transition-colors" />
              <FiYoutube className="cursor-pointer hover:text-(--secondary)  text-(--text-white) transition-colors" />
            </div>
          </div>

          {/* Page links */}
          <div>
            <h3 className="text-(--text-white) mb-7 font-medium text-lg">Page</h3>
            <ul className="space-y-4 text-sm">
              {navLinks.map((item) => (
                <li
                  key={item}
                  className="hover:text-(--secondary) transition-colors cursor-pointer"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="text-(--text-white) mb-7 font-medium text-lg">Info</h3>
            <ul className="space-y-4 text-sm">
              {infoLinks.map((item) => (
                <li
                  key={item}
                  className="hover:text-(--secondary) transition-colors cursor-pointer"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Office */}
          <div>
            <h3 className="text-(--text-white) mb-7 font-medium text-lg">Office</h3>
            <ul className="space-y-4 text-sm">
              <li className="">
                43111 Hai Trieu street,
                <br />
                <br />
                District 1, HCMC <br /> <br />
                Vietnam
              </li>
              <li>84-756-3237</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-xs text-(--text-gray)">
            <span className="text-white">
              Copyright © 2025 3legant. All rights reserved
            </span>
            <span className="hidden sm:inline-block">|</span>
            <span className="hover:text-white cursor-pointer">
              Privacy Policy
            </span>
            <span className="hidden sm:inline-block">|</span>
            <span className="hover:text-white cursor-pointer">
              Terms & Conditions
            </span>
          </div>

          <div className="flex items-center gap-2 text-4xl text-white">
            <FaCcVisa />
            <FaCcMastercard />
            <FaCcPaypal />
            <FaCcApplePay />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


