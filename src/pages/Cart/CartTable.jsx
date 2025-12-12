import React, { useEffect } from "react";

const CartTable = ({
  items,
  removeItem,
  updateQuantity,
  shippingOptions,
  shipping,
  setShipping,
  totals,
  couponApplied,
  setCouponApplied,
  proceedToCheckout,
  navigate,
}) => {
  useEffect(() => {
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }, 100);
  }, []);

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Responsive Table Wrapper */}
      <div className="overflow-x-auto w-full md:w-[65%]">
        <table className="min-w-[700px] w-full text-left border-collapse lg:min-w-[300px]">
          {/* Table Head */}
          <thead>
            <tr className="text-sm text-(--text-dark) border-b border-(--text-gray)">
              <th className="py-3 px-2">Product</th>
              <th className="py-3 px-2 text-center">Quantity</th>
              <th className="py-3 px-2 text-center">Price</th>
              <th className="py-3 px-2 text-right">Subtotal</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {items.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center py-6 text-(--text-gray)">
                  Cart is empty.
                </td>
              </tr>
            )}

            {items.map((item) => {
              const priceNumber = parseFloat(
                String(item.price || "0").replace("$", "")
              );
              const subtotal = priceNumber * (item.quantity || 1);

              return (
                <tr key={item.title} className="border-b border-(--border)">
                  {/* Product */}
                  <td className="py-4 px-2">
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 bg-(--image-bg) rounded overflow-hidden flex items-center justify-center">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="font-semibold text-(--text-dark)">
                          {item.title}
                        </div>
                        <div className="text-(--text-gray) text-xs">
                          {item.color}
                        </div>

                        <button
                          onClick={() => removeItem(item.title)}
                          className="text-(--text-gray) text-sm font-semibold cursor-pointer"
                        >
                          ✕ Remove
                        </button>
                      </div>
                    </div>
                  </td>

                  {/* Quantity */}
                  <td className="py-4 px-2 text-center">
                    <div className="mx-auto flex items-center border border-(--text-gray) rounded-md px-3 py-2 gap-4 w-fit">
                      <button
                        onClick={() => updateQuantity(item.title, -1)}
                        className="cursor-pointer"
                      >
                        -
                      </button>
                      <span className="min-w-[20px] text-center text-sm">
                        {item.quantity || 1}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.title, 1)}
                        className="cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </td>

                  {/* Price */}
                  <td className="py-4 px-2 text-center text-(--text-dark) text-sm">
                    ${priceNumber.toFixed(2)}
                  </td>

                  {/* Subtotal */}
                  <td className="py-4 px-2 text-right font-semibold text-(--text-dark) text-sm">
                    ${subtotal.toFixed(2)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* summary */}
      <div className="border border-(--text-gray) rounded-lg p-5 h-fit space-y-4 md:w-[30%]">
        <h3 className="font-semibold text-(--text-dark)">Cart summary</h3>

        <div className="space-y-3">
          {shippingOptions.map((option) => (
            <label
              key={option.label}
              className="flex items-center justify-between border border-(--border) rounded-md px-3 py-2 cursor-pointer"
              onClick={() => setShipping(option)}
            >
              <div className="flex items-center gap-2 text-sm text-(--text-dark)">
                <input
                  type="radio"
                  checked={shipping.label === option.label}
                  onChange={() => setShipping(option)}
                />
                {option.label}
              </div>
              <div className="text-sm text-(--text-dark)">
                {option.price === 0 ? "$0.00" : `+$${option.price.toFixed(2)}`}
              </div>
            </label>
          ))}
        </div>

        <div className="border-t border-(--border) pt-3 space-y-2 text-sm">
          <div className="flex justify-between text-(--text-dark) font-semibold">
            <span>Subtotal</span>
            <span>${totals.subtotal.toFixed(2)}</span>
          </div>
          {couponApplied && (
            <div className="flex justify-between text-(--text-gray)">
              <span>Discount (5%)</span>
              <span>- ${totals.discount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between font-semibold text-(--text-dark) text-base">
            <span>Total</span>
            <span>${totals.total.toFixed(2)}</span>
          </div>
        </div>

        <button
          className="w-full bg-(--text-dark) text-white py-3 rounded-md font-medium cursor-pointer hover:opacity-90 transition-opacity"
          onClick={proceedToCheckout}
          disabled={items.length === 0}
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default CartTable;
