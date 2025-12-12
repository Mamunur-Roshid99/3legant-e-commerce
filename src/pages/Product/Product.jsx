import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { MdOutlineNavigateNext } from "react-icons/md";
import { FaStar } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";

const Product = () => {
  const location = useLocation();
  const { addItem } = useCart();
  useEffect(() => {
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }, 100);
  }, []);

  const getInitialProduct = () => {
    if (location.state) {
      localStorage.setItem("lastProduct", JSON.stringify(location.state));
      return location.state;
    }
    const stored = localStorage.getItem("lastProduct");
    if (stored) return JSON.parse(stored);
    return null;
  };

  const [productData, setProductData] = React.useState(getInitialProduct());

  React.useEffect(() => {
    if (location.state) {
      setProductData(location.state);
      localStorage.setItem("lastProduct", JSON.stringify(location.state));
    }
  }, [location.state]);

  const galleryImages =
    productData?.galleryImages ||
    (productData?.image
      ? [productData.image]
      : ["./images/1.png", "./images/2.jpg", "./images/3.png"]);
  const colors = [
    { name: "Black", swatch: "#141718" },
    { name: "Gray", swatch: "#6C7275" },
    { name: "Green", swatch: "#38cb89" },
  ];
  const sizes = ["18 US", "20 US", "22 US", "24 US", "26 US", "28 US", "30 US"];
  const reviews = [
    {
      name: "Sofia Havertz",
      avatar: "./images/18.jpg",
      date: "01/01/2023",
      title: "Highly recommended",
      body: "I bought it 3 weeks ago and now come back just to say “Awesome Product”. I really enjoy it. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint.",
    },
    {
      name: "Nicolas Jensen",
      avatar: "./images/19.jpg",
      date: "01/01/2023",
      title: "Best in this price",
      body: "I bought it 3 weeks ago and now come back just to say “Awesome Product”. I really enjoy it. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint.",
    },
    {
      name: "Michele Jensen",
      avatar: "./images/20.jpg",
      date: "01/01/2023",
      title: "Value for money",
      body: "I bought it 3 weeks ago and now come back just to say “Awesome Product”. I really enjoy it. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint.",
    },
  ];

  const [selectedImage, setSelectedImage] = React.useState(galleryImages[0]);
  const [activeTab, setActiveTab] = React.useState("Reviews");
  const [quantity, setQuantity] = React.useState(1);

  React.useEffect(() => {
    setSelectedImage(galleryImages[0]);
  }, [galleryImages]);

  const addToCart = () => {
    addItem(
      {
        title: productData?.title || "Footwear",
        price: productData?.price || "$198.00",
        oldPrice: productData?.oldPrice,
        image: productData?.image || selectedImage,
        galleryImages,
        color: productData?.color || "Color: Black",
        size: productData?.size || "Size: 9",
      },
      quantity
    );
  };

  const tabContent = {
    "Additional Info": (
      <div className="text-sm text-(--text-gray) space-y-2">
        <p>Material: Genuine leather upper with breathable mesh lining.</p>
        <p>Care: Spot clean with mild soap; air dry only.</p>
        <p>Warranty: 6 months manufacturing warranty.</p>
      </div>
    ),
    Description: (
      <div className="text-sm text-(--text-gray) space-y-2">
        <p>
          Designed for everyday wear with enhanced cushioning and lightweight
          construction. The outsole offers excellent grip while the padded
          collar keeps your ankle supported.
        </p>
        <p>
          Perfect for long walks, casual outings, and pairing with your favorite
          athleisure fits.
        </p>
      </div>
    ),
    Reviews: (
      <div className="space-y-6">
        <div className="flex items-center gap-3 text-(--text-dark)">
          <span className="text-lg">★★★★★</span>
          <span className="font-semibold">4.3</span>
          <span className="text-(--text-gray)">(3 reviews)</span>
        </div>

        <div className="space-y-6">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="border-b border-(--border) pb-6 flex flex-col gap-3"
            >
              <div className="flex items-center gap-3">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-(--text-dark)">
                    {review.name}
                  </div>
                  <div className="text-xs text-(--text-gray)">
                    {review.date}
                  </div>
                </div>
              </div>
              <div className="text-(--text-dark) text-lg">★★★★★</div>
              <div className="font-semibold text-(--text-dark)">
                {review.title}
              </div>
              <p className="text-sm text-(--text-gray) leading-relaxed">
                {review.body}
              </p>
              <div className="text-xs text-(--text-gray) underline">Reply</div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-6 border border-(--border) rounded-md px-6 py-4">
          <div className="bg-(--image-bg) rounded-md p-3">
            <span role="img" aria-label="delivery truck">
              🚚
            </span>
          </div>
          <div className="space-y-1">
            <div className="font-semibold text-(--text-dark)">
              Free Flat Rate Shipping
            </div>
            <div className="text-sm text-(--text-gray)">
              Estimates delivery 5-7 days
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <button className="border border-(--text-dark) text-(--text-dark) px-8 py-3 rounded-full font-medium cursor-pointer hover:bg-(--text-dark) hover:text-white transition-colors">
            Load more
          </button>
        </div>
      </div>
    ),
  };

  return (
    <div className="bg-(--primary)">
      <div className="max-w-7xl mx-auto px-4 md:px-12 lg:px-24 py-8 space-y-10">
        <div className="flex items-center gap-2 text-sm font-medium mb-7">
          <h1 className="text-(--text-gray)">Home</h1>
          <MdOutlineNavigateNext />
          <h1 className="text-(--text-gray)">Shop</h1>
          <MdOutlineNavigateNext />
          <h1 className="cursor-pointer">Product</h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="relative bg-(--image-bg) rounded-lg p-6 flex items-center justify-center">
              <span className="absolute top-4 left-4 flex flex-col items-center gap-2 text-xs font-bold">
                <span className="bg-white text-black px-2 py-1 rounded">
                  NEW
                </span>
                <span className="bg-(--secondary) px-2 py-1 rounded text-white">
                  -50%
                </span>
              </span>
              <img
                src={selectedImage}
                alt="Nike sneakers"
                className="w-full max-w-md h-auto object-contain"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {galleryImages.map((src, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setSelectedImage(src)}
                  className={`bg-(--image-bg) rounded-lg p-3 flex items-center justify-center transition-all ${
                    selectedImage === src ? "" : ""
                  }`}
                >
                  <img
                    src={src}
                    alt="Product angle"
                    className="w-full h-24 object-contain"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="space-y-5">
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-(--text-dark)">
                <div className="flex items-center gap-1 text-(--star) text-sm">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
                <span className="text-xs">4.8 Star Rating</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-semibold text-(--text-dark)">
                {productData?.title || "Footwear"}
              </h1>
              <p className="text-(--text-gray) text-sm leading-relaxed">
                Buy and sell sneakers near you. Find new and rare sneakers and
                fast delivery. Carefully handcrafted from genuine Italian
                leather.
              </p>
            </div>

            <div className="flex items-center gap-3 font-semibold">
              <span className="text-2xl lg:text-3xl text-(--text-dark)">
                {productData?.price || "$198.00"}
              </span>
              {productData?.oldPrice && (
                <span className="text-(--text-gray) line-through lg:text-lg">
                  {productData.oldPrice}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-2 border-y border-y-[#E8ECEF] py-4">
              <span className="text-sm text-[#343839]">Offer ends in:</span>
              <div className="flex items-center gap-2 text-xs font-semibold">
                {[
                  { label: "Days", value: "02" },
                  { label: "Hours", value: "12" },
                  { label: "Mins", value: "45" },
                  { label: "Sec", value: "05" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="w-18 py-2 text-center text-(--text-dark) bg-(--image-bg)"
                  >
                    <div className="text-lg">{item.value}</div>
                    <div className="text-(--text-gray) text-xs">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="text-(--text-gray) font-semibold">
                Measurements
              </div>
              <p className="text-lg">17 1/2x20 5/8 "</p>
            </div>

            <div className="space-y-2">
              <div className="text-(--text-gray) font-semibold">
                Choose Color
              </div>
              <div className="flex items-center gap-3">
                {colors.map((color) => (
                  <button
                    key={color.name}
                    className="w-10 h-10 rounded-full border border-(--border) flex items-center justify-center hover:border-(--text-dark) transition-colors"
                    title={color.name}
                  >
                    <span
                      className="w-8 h-8 rounded-full block"
                      style={{ backgroundColor: color.swatch }}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 w-full">
              <div className="flex items-center justify-between bg-(--image-bg) rounded-md px-4 py-3 text-sm font-medium w-[30%] lg:text-base">
                <button
                  className="text-(--text-gray)"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  -
                </button>
                <span className="text-(--text-dark)">{quantity}</span>
                <button
                  className="text-(--text-dark)"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  +
                </button>
              </div>
              <button
                className="border border-(--text-dark) text-(--text-dark) rounded-md px-6 py-3 font-semibold w-[70%] text-sm flex items-center justify-center gap-3 cursor-pointer lg:text-base
              "
              >
                <FaRegHeart />
                Wishlist
              </button>
            </div>

            <button
              className="w-full bg-(--text-dark) text-white rounded-md py-3 font-medium hover:opacity-90 transition-opacity cursor-pointer"
              onClick={addToCart}
            >
              Add to Cart
            </button>

            <div className="text-xs space-y-2 border-t border-t-(--border) pt-3">
              <div className="grid grid-cols-2 w-70">
                <h1 className="text-(--text-gray)">SKU</h1>
                <p className="text-(--text-dark)">1117</p>
              </div>
              <div className="grid grid-cols-2 w-70">
                <h1 className="text-(--text-gray)">CATEGORY</h1>
                <p className="text-(--text-dark)">Living Room, Bedroom</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="space-y-6">
          <div className="flex items-center gap-10 border-b border-(--border)">
            {["Additional Info", "Description", "Reviews"].map((tab) => (
              <button
                key={tab}
                className={`text-sm font-medium pb-2 transition-colors cursor-pointer ${
                  activeTab === tab
                    ? "text-(--text-dark) border-b border-(--text-dark)"
                    : "text-(--text-gray)"
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div>{tabContent[activeTab]}</div>
        </div>
      </div>
    </div>
  );
};

export default Product;
