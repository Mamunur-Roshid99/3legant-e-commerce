import React, { useEffect } from "react";

const CompleteStep = ({ items, orderId, totals, navigate }) => {
  useEffect(() => {
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }, 100);
  }, []);
  console.log(items)

  return (
    <div className="shadow-sm flex flex-col items-center justify-center text-center p-5 py-8 gap-7 lg:max-w-3xl lg:mx-auto">
      <div className="space-y-2">
        <h2 className="text-xl font-medium text-(--text-gray) md:text-2xl">
          Thank you! 🎉
        </h2>
        <p className="text-[#23262F] font-medium text-2xl md:text-4xl">
          Your order has been received
        </p>
      </div>
      <div className="flex items-center justify-center gap-3">
        {items.slice(0, 3).map((item, idx) => (
          <div
            key={`${item.title}-${idx}`}
            className="w-20 h-20 bg-(--image-bg) rounded flex items-center justify-center"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-contain"
            />
          </div>
        ))}
      </div>
      <div className="space-y-3 text-sm">
        <div className="grid grid-cols-2 font-semibold gap-10 text-start">
          <span className="text-(--text-gray)">Order code:</span>
          <span>#{orderId || "Pending"}</span>
        </div>
        <div className="grid grid-cols-2  font-semibold gap-10 text-start">
          <span className="text-(--text-gray)">Date:</span>
          <span>October 19, 2023</span>
        </div>
        <div className="grid grid-cols-2  font-semibold gap-10 text-start">
          <span className="text-(--text-gray)">Total:</span>
          <span>${totals.total}</span>
        </div>
        <div className="grid grid-cols-2  font-semibold gap-10 text-start">
          <span className="text-(--text-gray)">Payment method:</span>
          <span>Credit Card</span>
        </div>
      </div>
      <button
        className="bg-(--text-dark) text-white px-8 py-3 font-medium hover:opacity-90 mt-4 rounded-full cursor-pointer text-sm"
        onClick={() => navigate("/shop")}
      >
        Purchase history
      </button>
    </div>
  );
};

export default CompleteStep;
