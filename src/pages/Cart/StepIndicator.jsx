import React, { useEffect } from "react";

const StepIndicator = ({ step }) => {
  const steps = ["Shopping cart", "Checkout details", "Order complete"];

  useEffect(() => {
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }, 100);
  }, []);

  return (
    <div className="flex items-center justify-center gap-15 mb-10">
      {steps.map((label, idx) => {
        const active = idx === step;
        const done = idx < step;
        return (
          <div
            key={label}
            className={`flex flex-col md:flex-row items-center gap-3 text-sm ${
              active
                ? "border-b-2 border-black pb-3"
                : done
                ? "border-b-2 border-(--secondary) pb-3"
                : ""
            }`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center border ${
                active
                  ? "border-(--text-dark) bg-(--text-dark) text-white"
                  : done
                  ? "border-(--secondary) bg-(--secondary) text-white"
                  : "border-(--border) bg-[#B1B5C3] text-white"
              }`}
            >
              {idx + 1}
            </div>
            <span
              className={`${
                active
                  ? "text-(--text-dark) font-semibold"
                  : done
                  ? "text-(--secondary)"
                  : "text-[#B1B5C3]"
              }`}
            >
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default StepIndicator;
