import React from "react";
import { useLocation } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const Product = () => {
  const location = useLocation();
  const { addItem } = useCart();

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
    (productData?.image ? [productData.image] : [
      "./images/1.png",
      "./images/2.jpg",
      "./images/3.png",
    ]);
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
      body:
        "I bought it 3 weeks ago and now come back just to say “Awesome Product”. I really enjoy it. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint.",
    },
    {
      name: "Nicolas Jensen",
      avatar: "./images/19.jpg",
      date: "01/01/2023",
      title: "Best in this price",
      body:
        "I bought it 3 weeks ago and now come back just to say “Awesome Product”. I really enjoy it. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint.",
    },
    {
      name: "Michele Jensen",
      avatar: "./images/20.jpg",
      date: "01/01/2023",
      title: "Value for money",
      body:
        "I bought it 3 weeks ago and now come back just to say “Awesome Product”. I really enjoy it. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint.",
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
          <button className="border border-(--text-dark) text-(--text-dark) px-6 py-3 rounded-md font-semibold hover:bg-(--text-dark) hover:text-white transition-colors">
            Load more
          </button>
        </div>
      </div>
    ),
  };

  return (
    <div className="bg-(--primary)">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-10 space-y-10">
        <p className="text-sm text-(--text-gray)">Home / Product</p>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="relative bg-(--image-bg) rounded-lg p-6 flex items-center justify-center">
              <span className="absolute top-4 left-4 flex items-center gap-2 text-xs font-semibold">
                <span className="bg-(--secondary) text-white px-2 py-1 rounded">
                  NEW
                </span>
                <span className="text-(--secondary)">-50%</span>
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
                  className={`bg-(--image-bg) rounded-lg p-3 flex items-center justify-center transition-all border ${
                    selectedImage === src
                      ? "border-(--text-dark) ring-2 ring-(--text-dark)"
                      : "border-transparent hover:ring-2 hover:ring-(--text-black)"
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
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs tracking-wide text-(--text-gray) uppercase">
                <span>{productData?.category || "Footwear"}</span>
                <span className="text-(--secondary)">
                  {productData?.stock || "In stock"}
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm text-(--star)">
                <span className="text-lg">★★★★★</span>
                <span>4.8 Star Rating</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-semibold text-(--text-dark)">
                {productData?.title || "Footwear"}
              </h1>
              <p className="text-(--text-gray) text-sm leading-relaxed">
                Buy and sell sneakers near you. Find new and rare sneakers and
                fast delivery. Carefully handcrafted from genuine Italian
                leather.{" "}
                <span className="underline text-(--text-dark)">
                  Why we love it?
                </span>
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl font-semibold text-(--text-dark)">
                {productData?.price || "$198.00"}
              </span>
              {productData?.oldPrice && (
                <span className="text-(--text-gray) line-through">
                  {productData.oldPrice}
                </span>
              )}
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm text-(--text-gray)">Offer ends in:</span>
              <div className="flex items-center gap-2 text-xs font-semibold">
                {[
                  { label: "Days", value: "02" },
                  { label: "Hours", value: "12" },
                  { label: "Mins", value: "45" },
                  { label: "Sec", value: "05" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="w-14 border border-(--border) rounded-md py-2 text-center text-(--text-dark)"
                  >
                    <div>{item.value}</div>
                    <div className="text-(--text-gray) text-[11px]">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="text-(--text-gray)">Delivery</div>
              <div className="flex items-center gap-2 text-(--text-dark)">
                <span className="font-semibold">
                  {productData?.deliveryLabel || '17" US 22" 50"'}
                </span>
                <span className="text-(--text-gray)">
                  {productData?.deliveryNote || "Free delivery"}
                </span>
              </div>
              <div className="text-(--text-gray)">
                Choose your color and size below
              </div>
            </div>

            <div className="space-y-4">
              <div className="text-sm text-(--text-dark)">Colors</div>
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

            <div className="space-y-3">
              <div className="flex items-center gap-4 text-sm text-(--text-dark)">
                <span>Choose size</span>
                <span className="text-(--text-gray) font-semibold">Size guide</span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    className="border border-(--border) rounded-md py-2 text-sm font-medium text-(--text-dark) hover:border-(--text-dark) transition-colors"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center justify-between border border-(--border) rounded-md px-4 py-3 text-sm font-medium">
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
              <button className="border border-(--text-dark) text-(--text-dark) rounded-md px-6 py-3 font-semibold hover:bg-(--text-dark) hover:text-white transition-colors">
                Wishlist
              </button>
            </div>

            <button
              className="w-full bg-(--text-dark) text-white rounded-md py-3 font-semibold hover:opacity-90 transition-opacity"
              onClick={addToCart}
            >
              Add to Cart
            </button>

            <div className="text-sm text-(--text-gray) space-y-1">
              <p>Stock availability: Only 27 left!</p>
              <p>Delivery: Free standard shipping on orders over $199.</p>
              <p>Return: 30 days easy return.</p>
            </div>
          </div>
        </div>

        {/* Reviews */}
          <div className="space-y-6">
            <div className="flex items-center gap-10 border-b border-(--border) pb-4">
              {["Additional Info", "Description", "Reviews"].map((tab) => (
                <button
                  key={tab}
                  className={`text-sm font-medium pb-2 transition-colors ${
                    activeTab === tab
                      ? "text-(--text-dark) border-b-2 border-(--text-dark)"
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
