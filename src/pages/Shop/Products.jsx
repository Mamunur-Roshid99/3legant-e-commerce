import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiFilter } from "react-icons/fi";
import { HiViewGrid } from "react-icons/hi";
import { FaChevronDown } from "react-icons/fa";
import { TfiLayoutGrid4Alt } from "react-icons/tfi";
import { CiGrid2V } from "react-icons/ci";
import { CiGrid2H } from "react-icons/ci";
import { FaStar } from "react-icons/fa";
import { MdCheckBoxOutlineBlank, MdCheckBox } from "react-icons/md";
import { useCart } from "../../context/CartContext";

const featured = [
  {
    image: "./images/1.png",
    title: "Shark - Men's cabretta white golf glove",
    price: "$19.00",
    badge: "HOT",
    priceValue: 19,
    category: "Glove Clubs",
  },
  {
    image: "./images/2.jpg",
    title: "Greg Norman - Men's Shark Logo Golf Polo Shirt",
    price: "$44.00",
    discountPercent: "-50%",
    badge: "HOT",
    priceValue: 44,
    category: "Golf Polo Shirt",
  },
  {
    image: "./images/3.png",
    title: "Shark - Men's cabretta white golf glove",
    price: "$19.00",
    badge: "HOT",
    priceValue: 19,
    category: "Glove Clubs",
  },
  {
    image: "./images/4.png",
    title: "Greg Norman - Men's Shark Logo Golf Polo Shirt",
    price: "$24.00",
    discountPercent: "-50%",
    badge: "HOT",
    priceValue: 24,
    category: "Golf Polo Shirt",
  },
  {
    image: "./images/5.png",
    title: "Shark - Men's cabretta white golf glove",
    price: "$19.00",
    badge: "HOT",
    priceValue: 19,
    category: "Glove Clubs",
  },
];

const Products = () => {
  const [active, setActive] = useState(0);
  const [checkedItems, setCheckedItems] = useState({});
  const [selectedCategory, setSelectedCategory] = useState("all");
  const navigate = useNavigate();
  const { addItem } = useCart();

  const baseClass = "border border-(--border) p-1 transition";

  const activeClass = "bg-[#F3F5F7] text-black";
  const inactiveClass = "text-[#6C7275]";

  const handleCheck = (value) => {
    setCheckedItems((prev) => ({
      ...prev,
      [value]: !prev[value],
    }));
  };

  const categories = [
    { label: "All Categories", value: "all" },
    ...Array.from(new Set(featured.map((item) => item.category || "Other")))
      .filter(Boolean)
      .map((cat) => ({
        label: cat,
        value: cat.toLowerCase(),
      })),
  ];

  const priceRanges = [
    { label: "All Price", value: "all" },
    { label: "$0.00 - $99.99", value: "0-99" },
    { label: "$100.00 - $199.99", value: "100-199" },
    { label: "$200.00 - 299.99", value: "200-299" },
    { label: "$300.00 - 399.99", value: "300-399" },
    { label: "$400.00+", value: "400+" },
  ];

  const getDisplayPrice = (item) => {
    if (item.discountPercent) {
      const originalPrice = parseFloat(item.price.replace("$", ""));
      const discount = parseFloat(item.discountPercent.replace(/[%-]/g, ""));
      const discountedPrice = originalPrice * (1 - discount / 100);
      return {
        price: `$${discountedPrice.toFixed(2)}`,
        oldPrice: item.price,
      };
    }
    return { price: item.price, oldPrice: null };
  };

  const matchesPriceRange = (price, ranges) => {
    if (ranges.length === 0 || ranges.includes("all")) return true;

    return ranges.some((range) => {
      if (range === "400+") return price >= 400;
      const [min, max] = range.split("-").map(Number);
      return price >= min && price <= max;
    });
  };

  const handleCardClick = (item) => {
    const priceInfo = getDisplayPrice(item);
    navigate("/product", { state: { ...item, ...priceInfo } });
  };

  const addToCart = (item) => {
    const priceInfo = getDisplayPrice(item);
    const itemWithPrice = { ...item, ...priceInfo };
    addItem({
      ...itemWithPrice,
      color: item.color || "Color: Black",
      size: item.size || "Size: 9",
    });
    // stay on the page after adding to cart
  };

  const activePriceFilters = Object.keys(checkedItems).filter(
    (key) => checkedItems[key]
  );

  const filteredProducts = featured.filter((item) => {
    const categoryMatch =
      selectedCategory === "all" ||
      (item.category || "").toLowerCase() === selectedCategory;
    const priceMatch = matchesPriceRange(
      item.priceValue || parseFloat(item.price.replace("$", "")),
      activePriceFilters
    );

    return categoryMatch && priceMatch;
  });

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-12 lg:px-24">
        <div className="lg:flex items-start justify-between">
          {/* left */}
          <div className="hidden lg:block lg:w-[20%] space-y-7">
            <div className="flex items-center gap-2 text-(--text-dark) font-semibold text-lg">
              <FiFilter />
              <h1>Filter</h1>
            </div>
            {/* CATEGORIES */}
            <div className="space-y-4">
              <h1 className="text-(--text-dark) font-semibold">CATEGORIES</h1>
              <div className="space-y-2">
                {categories.map((categorie, idx) => (
                  <div key={idx}>
                    <button
                      className={`text-sm cursor-pointer duration-300 hover:text-(--secondary) ${
                        selectedCategory === categorie.value
                          ? "text-(--secondary) font-semibold"
                          : "text-[#23262FCC]"
                      }`}
                      onClick={() => setSelectedCategory(categorie.value)}
                    >
                      {categorie.label}
                    </button>
                  </div>
                ))}
              </div>
            </div>
            {/* PRICE */}
            <div className="space-y-4">
              <h1 className="text-(--text-dark) font-semibold">PRICE</h1>
              <div className="space-y-2">
                {priceRanges.map((priceRange, idx) => (
                  <label
                    key={idx}
                    className="flex items-center justify-between gap-2 cursor-pointer"
                    onClick={() => handleCheck(priceRange.value)}
                  >
                    <span className="text-[#23262FCC] text-sm cursor-pointer">
                      {priceRange.label}
                    </span>
                    {/* React Icon checkbox */}
                    <span>
                      {checkedItems[priceRange.value] ? (
                        <MdCheckBox className="text-black text-2xl" />
                      ) : (
                        <MdCheckBoxOutlineBlank className="text-gray-500 text-2xl" />
                      )}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          {/* right */}
          <div className="space-y-10 lg:w-[75%]">
            {/* top */}
            <div className="flex items-center justify-between">
              <h1 className="font-semibold text-lg md:text-2xl">Living Room</h1>
              <div className="flex items-center gap-3 md:gap-5">
                {/* sort */}
                <el-dropdown class="inline-block">
                  <button class="inline-flex items-center gap-2 text-(--text-dark) font-semibold text-sm md:text-base">
                    Sort by <FaChevronDown />
                  </button>

                  <el-menu
                    anchor="bottom end"
                    popover
                    class="w-56 origin-top-right rounded-md bg-white-800 outline-1 -outline-offset-1 outline-white/10 transition transition-discrete [--anchor-gap:--spacing(2)] data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in border border-(--border)"
                  >
                    <div class="py-1">
                      <a
                        href="#"
                        class="block px-4 py-2 text-sm text-(--text-dark) focus:outline-hidden"
                      >
                        Golf Polo Shirt
                      </a>
                      <a
                        href="#"
                        class="block px-4 py-2 text-sm text-(--text-dark) focus:outline-hidden"
                      >
                        Glove Snow
                      </a>
                      <a
                        href="#"
                        class="block px-4 py-2 text-sm text-(--text-dark) focus:outline-hidden"
                      >
                        Golf Balls
                      </a>
                      <a
                        href="#"
                        class="block px-4 py-2 text-sm text-(--text-dark) focus:outline-hidden"
                      >
                        Glove Clubs
                      </a>
                    </div>
                  </el-menu>
                </el-dropdown>
                {/* view */}
                <div className="flex items-center text-lg md:text-2xl">
                  <button
                    onClick={() => setActive(0)}
                    className={`cursor-pointer ${baseClass} ${
                      active === 0 ? activeClass : inactiveClass
                    }`}
                  >
                    <TfiLayoutGrid4Alt />
                  </button>

                  <button
                    onClick={() => setActive(1)}
                    className={`cursor-pointer ${baseClass} ${
                      active === 1 ? activeClass : inactiveClass
                    }`}
                  >
                    <HiViewGrid />
                  </button>

                  <button
                    onClick={() => setActive(2)}
                    className={`cursor-pointer ${baseClass} ${
                      active === 2 ? activeClass : inactiveClass
                    }`}
                  >
                    <CiGrid2V />
                  </button>

                  <button
                    onClick={() => setActive(3)}
                    className={`cursor-pointer ${baseClass} ${
                      active === 3 ? activeClass : inactiveClass
                    }`}
                  >
                    <CiGrid2H />
                  </button>
                </div>
              </div>
            </div>
            {/* bottom */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
              {filteredProducts.map((items, idx) => (
                <div key={idx}>
                  <div
                    className="relative group cursor-pointer"
                    onClick={() => handleCardClick(items)}
                  >
                    {/* image */}
                    <div className="bg-(--image-bg) p-5 flex items-center justify-center mb-3 relative overflow-hidden">
                      <img
                        src={items.image}
                        alt={items.title}
                        className="h-72 md:h-80 lg:h-56"
                      />
                      {/* Add to cart button on hover */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 top-42 flex items-center justify-center">
                        <button
                          className="bg-(--text-dark) text-white font-semibold w-full rounded-md transition-opacity py-2 mx-10 cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(items);
                          }}
                        >
                          Add to cart
                        </button>
                      </div>
                    </div>
                    {/* star */}
                    <div className="flex items-center gap-1 text-(--star) text-sm mb-2">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>
                    <h1 className="font-semibold text-(--text-dark) mb-2">
                      {items.title}
                    </h1>
                    <div className="flex items-center gap-2">
                      {items.discountPercent ? (
                        <>
                          <h4 className="font-semibold text-(--text-dark)">
                            {(() => {
                              const originalPrice = parseFloat(
                                items.price.replace("$", "")
                              );
                              const discount = parseFloat(
                                items.discountPercent.replace(/[%-]/g, "")
                              );
                              const discountedPrice =
                                originalPrice * (1 - discount / 100);
                              return `$${discountedPrice.toFixed(2)}`;
                            })()}
                          </h4>
                          <h4 className="font-semibold text-(--text-gray) line-through">
                            {items.price}
                          </h4>
                        </>
                      ) : (
                        <h4 className="font-semibold text-(--text-dark)">
                          {items.price}
                        </h4>
                      )}
                    </div>
                    {/* badge and percent */}
                    <div className="absolute top-3 left-3 flex flex-col gap-2 text-xs">
                      <span className="font-bold text-(--text-dark) bg-white px-3 py-1 rounded-sm">
                        {items.badge}
                      </span>
                      {items.discountPercent && (
                        <span className="font-bold text-(--text-white) bg-(--secondary) px-3 py-1 rounded-sm">
                          {items.discountPercent}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center">
              <button className="border border-(--text-dark) px-8 py-2 rounded-full cursor-pointer font-medium text-sm">
                Show more
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
