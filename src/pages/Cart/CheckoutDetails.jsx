import React, { useEffect } from "react";
import { CiCreditCard2 } from "react-icons/ci";
import { LuCreditCard } from "react-icons/lu";

const CheckoutDetails = ({
  items,
  setStep,
  placeOrder,
  shipping,
  totals,
  couponApplied,
  setCouponApplied,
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
    <div className="grid lg:grid-cols-5 gap-8">
      <div className="lg:col-span-3 space-y-8">
        <div className="border border-(--text-gray) rounded-lg p-6 space-y-6">
          <h3 className="font-semibold text-(--text-dark) text-xl">
            Contact Information
          </h3>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* first name */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor=""
                className="font-bold text-(--text-gray) text-sm"
              >
                First Name
              </label>
              <input
                type="text"
                className="border border-(--border) rounded-md px-4 py-3 text-sm w-full placeholder:text-(--text-gray)"
                placeholder="First Name"
              />
            </div>
            {/* Last name */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor=""
                className="font-bold text-(--text-gray) text-sm"
              >
                Last Name
              </label>
              <input
                type="text"
                className="border border-(--border) rounded-md px-4 py-3 text-sm w-full placeholder:text-(--text-gray)"
                placeholder="Last Name"
              />
            </div>
            {/* number */}
            <div className="flex flex-col gap-2 md:col-span-2">
              <label
                htmlFor=""
                className="font-bold text-(--text-gray) text-sm"
              >
                Phone number
              </label>
              <input
                type="text"
                className="border border-(--border) rounded-md px-4 py-3 text-sm w-full placeholder:text-(--text-gray)"
                placeholder="Phone number"
              />
            </div>
            {/* email */}
            <div className="flex flex-col gap-2 md:col-span-2">
              <label
                htmlFor=""
                className="font-bold text-(--text-gray) text-sm"
              >
                Your Email
              </label>
              <input
                type="email"
                className="border border-(--border) rounded-md px-4 py-3 text-sm w-full placeholder:text-(--text-gray)"
                placeholder="Your Email"
              />
            </div>
          </div>
        </div>

        <div className="border border-(--text-gray) rounded-lg p-6 space-y-6">
          <h3 className="font-semibold text-(--text-dark) text-xl">
            Shipping Address
          </h3>
          <div className="grid grid-cols-2 gap-5">
            {/* Street Address * */}
            <div className="flex flex-col gap-2 col-span-2">
              <label
                htmlFor=""
                className="font-bold text-(--text-gray) text-sm"
              >
                Street Address *
              </label>
              <input
                type="text"
                className="border border-(--border) rounded-md px-4 py-3 text-sm w-full placeholder:text-(--text-gray)"
                placeholder="Street Address"
              />
            </div>
            {/* Country * */}
            <div className="flex flex-col gap-2 col-span-2">
              <label
                htmlFor=""
                className="font-bold text-(--text-gray) text-sm"
              >
                Country *
              </label>
              <input
                type="text"
                className="border border-(--border) rounded-md px-4 py-3 text-sm w-full placeholder:text-(--text-gray)"
                placeholder="Country"
              />
            </div>
            {/* Town / City * */}
            <div className="flex flex-col gap-2 col-span-2">
              <label
                htmlFor=""
                className="font-bold text-(--text-gray) text-sm"
              >
                Town / City *
              </label>
              <input
                type="text"
                className="border border-(--border) rounded-md px-4 py-3 text-sm w-full placeholder:text-(--text-gray)"
                placeholder="Town / City"
              />
            </div>
            {/* State */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor=""
                className="font-bold text-(--text-gray) text-sm"
              >
                State
              </label>
              <input
                type="text"
                className="border border-(--border) rounded-md px-4 py-3 text-sm w-full placeholder:text-(--text-gray)"
                placeholder="State"
              />
            </div>
            {/* Zip Code */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor=""
                className="font-bold text-(--text-gray) text-sm"
              >
                Zip Code
              </label>
              <input
                type="text"
                className="border border-(--border) rounded-md px-4 py-3 text-sm w-full placeholder:text-(--text-gray)"
                placeholder="Zip Code"
              />
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm text-(--text-gray)">
            <input type="checkbox" /> Use a different billing address (optional)
          </label>
        </div>

        <div className="border border-(--text-gray) rounded-lg p-6 space-y-6">
          <h3 className="font-semibold text-(--text-dark) text-xl">
            Payment method
          </h3>
          <div className="border-b border-b-(--text-gray) pb-7 space-y-5">
            <label className="flex items-center justify-between gap-2 text-(--text-dark) border border-(--text-dark) px-2 py-3 rounded-sm cursor-pointer">
              <div className="flex items-center gap-3">
                <input type="radio" name="payment" defaultChecked /> Pay by Card
                Debit
              </div>
              <div>
                <CiCreditCard2 className="text-xl" />
              </div>
            </label>
            <label className="flex items-center gap-2 text-(--text-dark) border border-(--text-dark) px-2 py-3 rounded-sm cursor-pointer">
              <div className="flex items-center gap-3">
                <input type="radio" name="payment" /> Paypal
              </div>
            </label>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {/* Card Number */}
            <div className="flex flex-col gap-2 col-span-2">
              <label
                htmlFor=""
                className="font-bold text-(--text-gray) text-sm"
              >
                Card Number
              </label>
              <input
                type="text"
                className="border border-(--border) rounded-md px-4 py-3 text-sm w-full placeholder:text-(--text-gray)"
                placeholder="Card Number"
              />
            </div>
            {/* Expiration date */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor=""
                className="font-bold text-(--text-gray) text-sm"
              >
                Expiration date
              </label>
              <input
                type="text"
                className="border border-(--border) rounded-md px-4 py-3 text-sm w-full placeholder:text-(--text-gray)"
                placeholder="Expiration date"
              />
            </div>
            {/* CVC */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor=""
                className="font-bold text-(--text-gray) text-sm"
              >
                CVC
              </label>
              <input
                type="text"
                className="border border-(--border) rounded-md px-4 py-3 text-sm w-full placeholder:text-(--text-gray)"
                placeholder="CVC"
              />
            </div>
          </div>
        </div>

        <div>
          <button
            className="bg-(--text-dark) text-white px-6 py-3 rounded-md font-medium hover:opacity-90 w-full cursor-pointer"
            onClick={placeOrder}
          >
            Place Order
          </button>
        </div>
      </div>

      <div className="border border-(--text-gray) rounded-lg p-5 h-fit space-y-6 lg:col-span-2">
        <h3 className="font-semibold text-(--text-dark) text-xl">
          Order summary
        </h3>
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.title}
              className="flex items-center justify-between gap-3 border-b border-b-[#E8ECEF] pb-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 bg-(--image-bg) rounded flex items-center justify-center lg:size-20">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="text-sm space-y-2">
                  <div className="font-semibold text-(--text-dark)">
                    {item.title}
                  </div>
                  <div className="text-(--text-gray)">{item.color || ""}</div>
                </div>
              </div>
              <div className="text-sm font-semibold text-(--text-dark) flex items-center gap-2">
                <div>{item.quantity || 1}</div> × <div>{item.price}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            className="border border-(--border) rounded-md px-4 py-3 text-sm w-full placeholder:text-(--text-gray)"
            placeholder="Promo code"
          />
          <button
            className="px-4 py-2 rounded-md font-semibold bg-(--text-dark) text-white cursor-pointer text-sm"
            onClick={() => setCouponApplied(true)}
          >
            Apply
          </button>
        </div>

        <div className="space-y-3">
          {couponApplied && (
            <div className="flex items-center justify-between w-full text-sm border-b border-b-(--border) pb-3">
              <div className="flex items-center gap-2 ">
                <LuCreditCard className="text-lg" />
                <h1 className="font-medium">JenkateMW</h1>
              </div>
              <p className="text-(--secondary) font-semibold">
                -5% coupon applied
              </p>
            </div>
          )}

          <div className="flex justify-between text-(--text-dark) text-sm border-b border-b-(--border) pb-3">
            <span>Shipping</span>
            <span className="font-semibold">
              {shipping.price === 0 ? "Free" : `$${shipping.price.toFixed(2)}`}
            </span>
          </div>

          <div className="flex justify-between text-(--text-dark) text-sm border-b border-b-(--border) pb-3">
            <span>Subtotal</span>
            <span className="font-semibold">${totals.subtotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between font-semibold text-(--text-dark) text-base">
            <span>Total</span>
            <span>${totals.total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutDetails;
