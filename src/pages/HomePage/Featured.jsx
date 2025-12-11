import React from "react";
import { FaStar } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const featured = [
  {
    image: "./images/1.png",
    title: "Shark - Men's cabretta white golf glove",
    price: "$19.00",
    badge: "HOT",
  },
  {
    image: "./images/2.jpg",
    title: "Greg Norman - Men's Shark Logo Golf Polo Shirt",
    price: "$24.00",
    discountPercent: "-50%",
    badge: "HOT",
  },
  {
    image: "./images/3.png",
    title: "Shark - Men's cabretta white golf glove",
    price: "$19.00",
    badge: "HOT",
  },
  {
    image: "./images/4.png",
    title: "Greg Norman - Men's Shark Logo Golf Polo Shirt",
    price: "$24.00",
    discountPercent: "-50%",
    badge: "HOT",
  },
  {
    image: "./images/5.png",
    title: "Shark - Men's cabretta white golf glove",
    price: "$19.00",
    badge: "HOT",
  },
];

const Featured = () => {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [swiper, setSwiper] = React.useState(null);
  const [slidesPerGroup, setSlidesPerGroup] = React.useState(1);
  
  // Calculate total slide groups based on items per group
  const calculateTotalSlides = (groupSize) => {
    return Math.ceil(featured.length / groupSize);
  };
  
  const [totalSlides, setTotalSlides] = React.useState(calculateTotalSlides(1));

  const handleSwiperInit = (swiperInstance) => {
    setSwiper(swiperInstance);
    const currentGroupSize = swiperInstance.params.slidesPerGroup || 1;
    setSlidesPerGroup(currentGroupSize);
    setTotalSlides(calculateTotalSlides(currentGroupSize));
  };

  const handleSlideChange = (swiperInstance) => {
    const currentGroupSize = swiperInstance.params.slidesPerGroup || 1;
    const currentGroup = Math.floor(swiperInstance.activeIndex / currentGroupSize);
    setActiveIndex(currentGroup);
    
    // Update total slides if group size changed
    const newTotal = calculateTotalSlides(currentGroupSize);
    if (newTotal !== totalSlides) {
      setTotalSlides(newTotal);
      setSlidesPerGroup(currentGroupSize);
    }
  };

  const handlePaginationClick = (groupIndex) => {
    if (swiper) {
      const slideIndex = groupIndex * slidesPerGroup;
      swiper.slideTo(slideIndex);
    }
  };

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

  const goToProduct = (item) => {
    const priceInfo = getDisplayPrice(item);
    navigate("/product", { state: { ...item, ...priceInfo } });
  };

  const addToCart = (item) => {
    const priceInfo = getDisplayPrice(item);
    addItem({
      ...item,
      ...priceInfo,
      color: item.color || "Color: Black",
      size: item.size || "Size: 9",
    });
  };

  return (
    <div className="py-14">
      <div className="max-w-7xl mx-auto px-4 md:px-12 lg:px-24">
        <div className="space-y-8">
          {/* top */}
          <div className="flex items-center justify-between">
            <h1 className="font-semibold text-2xl lg:text-4xl">
              Featured
            </h1>
            {/* Pagination dot */}
            <div className="flex items-center gap-3 justify-between">
              {[...Array(totalSlides)].map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => handlePaginationClick(idx)}
                  className={`${
                    activeIndex === idx
                      ? "border border-(--text-dark) p-0.5 rounded-full"
                      : ""
                  }`}
                >
                  <div
                    className={`${
                      activeIndex === idx
                        ? "bg-(--text-dark) size-2 rounded-full"
                        : "bg-(--text-gray) size-1.5 rounded-full"
                    }`}
                  ></div>
                </button>
              ))}
            </div>
          </div>
          {/* bottom */}
          <Swiper
            modules={[Pagination]}
            spaceBetween={32}
            slidesPerView={1}
            slidesPerGroup={1}
            loop={true}
            onSwiper={handleSwiperInit}
            onSlideChange={handleSlideChange}
            onBreakpoint={handleSlideChange}
            breakpoints={{
              768: {
                slidesPerView: 2,
                slidesPerGroup: 2,
              },
              1024: {
                slidesPerView: 3,
                slidesPerGroup: 3,
              },
            }}
            className="featured-swiper"
          >
            {featured.map((items, idx) => (
              <SwiperSlide key={idx}>
                <div
                  className="relative group cursor-pointer"
                  onClick={() => goToProduct(items)}
                >
                  {/* image */}
                  <div className="bg-(--image-bg) p-5 flex items-center justify-center mb-3 relative overflow-hidden">
                    <img
                      src={items.image}
                      alt={items.title}
                      className="h-72 md:h-80"
                    />
                    {/* Add to cart button on hover */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 top-72 flex items-center justify-center">
                      <button 
                        className="bg-(--text-dark) text-white font-semibold w-full rounded-md transition-opacity py-3 mx-10 cursor-pointer"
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
                  <h1 className="font-semibold text-(--text-dark) text-lg mb-2">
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
                  <div className="absolute top-3 left-3 flex flex-col gap-2 text-sm">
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
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default Featured;
