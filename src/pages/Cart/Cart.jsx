import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const shippingOptions = [
  { label: "Free shipping", price: 0 },
  { label: "Express shipping", price: 15 },
  { label: "Pick Up", price: 21 },
];

const Cart = () => {
  const { items, updateQuantity, removeItem, clearCart, derived } = useCart();
  const [shipping, setShipping] = useState(shippingOptions[0]);
  const [step, setStep] = useState(0); // 0: cart, 1: checkout, 2: complete
  const [couponApplied, setCouponApplied] = useState(false);
  const [orderId, setOrderId] = useState("");
  const navigate = useNavigate();

  const totals = useMemo(() => {
    const subtotal = derived.subtotal;
    const discount = couponApplied ? subtotal * 0.05 : 0;
    const total = subtotal - discount + shipping.price;
    return { subtotal, discount, total };
  }, [derived.subtotal, shipping, couponApplied]);

  useEffect(() => {
    // Only snap back to cart if user is not on the completed step
    if (items.length === 0 && step !== 2) {
      setStep(0);
    }
  }, [items.length, step]);

  const proceedToCheckout = () => {
    if (items.length === 0) return;
    setStep(1);
  };

  const placeOrder = () => {
    const id = Math.floor(Math.random() * 1_000_000_000);
    setOrderId(id);
    setStep(2);
    clearCart();
  };

  const StepIndicator = () => {
    const steps = ["Shopping cart", "Checkout details", "Order complete"];
    return (
      <div className="flex items-center justify-center gap-10 mb-10">
        {steps.map((label, idx) => {
          const active = idx === step;
          const done = idx < step;
          return (
            <div key={label} className="flex flex-col items-center gap-2 text-sm">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center border ${
                  active
                    ? "border-(--text-dark) bg-(--text-dark) text-white"
                    : done
                    ? "border-(--secondary) bg-(--secondary) text-white"
                    : "border-(--border) text-(--text-gray)"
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
                    : "text-(--text-gray)"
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

  const CartTable = () => (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* items */}
      <div className="lg:col-span-2 space-y-6">
        <div className="hidden md:grid grid-cols-12 text-xs text-(--text-gray) uppercase border-b border-(--border) pb-3">
          <div className="col-span-5">Product</div>
          <div className="col-span-2 text-center">Quantity</div>
          <div className="col-span-2 text-center">Price</div>
          <div className="col-span-3 text-right">Subtotal</div>
        </div>

        <div className="space-y-6">
          {items.length === 0 && (
            <div className="text-center text-(--text-gray)">Cart is empty.</div>
          )}
          {items.map((item) => {
            const priceNumber = parseFloat(String(item.price || "0").replace("$", ""));
            const subtotal = priceNumber * (item.quantity || 1);
            return (
              <div
                key={item.title}
                className="grid md:grid-cols-12 gap-4 border-b border-(--border) pb-4"
              >
                <div className="md:col-span-5 flex gap-4">
                  <div className="w-20 h-20 bg-(--image-bg) rounded overflow-hidden flex items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="font-semibold text-(--text-dark)">
                      {item.title}
                    </div>
                    <div className="text-(--text-gray)">{item.color || ""}</div>
                    <div className="text-(--text-gray)">{item.size || ""}</div>
                    <div className="flex gap-2 text-xs text-(--text-gray)">
                      <button onClick={() => removeItem(item.title)}>✕ Remove</button>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-2 flex md:block items-center justify-between">
                  <div className="flex items-center border border-(--border) rounded-md px-3 py-2 gap-4 mx-auto">
                    <button onClick={() => updateQuantity(item.title, -1)}>-</button>
                    <span className="min-w-[24px] text-center">
                      {item.quantity || 1}
                    </span>
                    <button onClick={() => updateQuantity(item.title, 1)}>+</button>
                  </div>
                </div>

                <div className="md:col-span-2 flex md:block items-center justify-between text-sm">
                  <span className="md:hidden text-(--text-gray)">Price</span>
                  <span className="font-semibold text-(--text-dark)">
                    ${priceNumber.toFixed(2)}
                  </span>
                </div>

                <div className="md:col-span-3 flex md:block items-center justify-between text-sm text-right">
                  <span className="md:hidden text-(--text-gray)">Subtotal</span>
                  <span className="font-semibold text-(--text-dark)">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* summary */}
      <div className="border border-(--border) rounded-lg p-5 h-fit space-y-4">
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
          <div className="flex justify-between text-(--text-gray)">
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
          className="w-full bg-(--text-dark) text-white py-3 rounded-md font-semibold hover:opacity-90 transition-opacity"
          onClick={proceedToCheckout}
          disabled={items.length === 0}
        >
          Checkout
        </button>
        <button
          className="w-full border border-(--border) text-(--text-dark) py-3 rounded-md font-medium hover:bg-(--image-bg)"
          onClick={() => navigate("/shop")}
        >
          Continue shopping
        </button>
      </div>
    </div>
  );

  const CheckoutDetails = () => (
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
        <div className="border border-(--border) rounded-lg p-6 space-y-4">
          <h3 className="font-semibold text-(--text-dark)">Contact Information</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <input className="border border-(--border) rounded-md px-4 py-2" placeholder="First name" />
            <input className="border border-(--border) rounded-md px-4 py-2" placeholder="Last name" />
          </div>
          <input className="border border-(--border) rounded-md px-4 py-2 w-full" placeholder="Phone number" />
          <input className="border border-(--border) rounded-md px-4 py-2 w-full" placeholder="Email address" />
        </div>

        <div className="border border-(--border) rounded-lg p-6 space-y-4">
          <h3 className="font-semibold text-(--text-dark)">Shipping Address</h3>
          <input className="border border-(--border) rounded-md px-4 py-2 w-full" placeholder="Street Address" />
          <div className="grid md:grid-cols-2 gap-4">
            <input className="border border-(--border) rounded-md px-4 py-2" placeholder="Country" />
            <input className="border border-(--border) rounded-md px-4 py-2" placeholder="City" />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <input className="border border-(--border) rounded-md px-4 py-2" placeholder="State" />
            <input className="border border-(--border) rounded-md px-4 py-2" placeholder="Zip Code" />
          </div>
          <label className="flex items-center gap-2 text-sm text-(--text-gray)">
            <input type="checkbox" /> Use a different billing address
          </label>
        </div>

        <div className="border border-(--border) rounded-lg p-6 space-y-4">
          <h3 className="font-semibold text-(--text-dark)">Payment method</h3>
          <label className="flex items-center gap-2 text-sm text-(--text-dark)">
            <input type="radio" name="payment" defaultChecked /> Pay by Card Debit
          </label>
          <label className="flex items-center gap-2 text-sm text-(--text-dark)">
            <input type="radio" name="payment" /> Paypal
          </label>
          <div className="grid md:grid-cols-2 gap-4">
            <input className="border border-(--border) rounded-md px-4 py-2" placeholder="Card number" />
            <input className="border border-(--border) rounded-md px-4 py-2" placeholder="Name on card" />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <input className="border border-(--border) rounded-md px-4 py-2" placeholder="MM/YY" />
            <input className="border border-(--border) rounded-md px-4 py-2" placeholder="CVC code" />
          </div>
        </div>

        <div className="flex gap-3">
          <button
            className="border border-(--border) text-(--text-dark) px-6 py-3 rounded-md font-medium hover:bg-(--image-bg)"
            onClick={() => setStep(0)}
          >
            Back to cart
          </button>
          <button
            className="bg-(--text-dark) text-white px-6 py-3 rounded-md font-semibold hover:opacity-90"
            onClick={placeOrder}
          >
            Place Order
          </button>
        </div>
      </div>

      <div className="border border-(--border) rounded-lg p-5 h-fit space-y-4">
        <h3 className="font-semibold text-(--text-dark)">Order summary</h3>
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.title} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 bg-(--image-bg) rounded flex items-center justify-center">
                  <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                </div>
                <div className="text-sm">
                  <div className="font-semibold text-(--text-dark)">{item.title}</div>
                  <div className="text-(--text-gray)">{item.color || ""}</div>
                </div>
              </div>
              <div className="text-sm font-semibold text-(--text-dark)">
                {item.quantity || 1} × {item.price}
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            className="border border-(--border) rounded-md px-4 py-2 w-full"
            placeholder="Promo code"
          />
          <button
            className="border border-(--text-dark) text-(--text-dark) px-4 py-2 rounded-md font-semibold hover:bg-(--text-dark) hover:text-white transition-colors"
            onClick={() => setCouponApplied(true)}
          >
            Apply
          </button>
        </div>

        {couponApplied && (
          <div className="text-xs text-(--secondary)">-5% coupon applied</div>
        )}

        <div className="border-t border-(--border) pt-3 space-y-2 text-sm">
          <div className="flex justify-between text-(--text-gray)">
            <span>Subtotal</span>
            <span>${totals.subtotal.toFixed(2)}</span>
          </div>
          {couponApplied && (
            <div className="flex justify-between text-(--text-gray)">
              <span>Discount</span>
              <span>- ${totals.discount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between text-(--text-gray)">
            <span>Shipping</span>
            <span>{shipping.price === 0 ? "Free" : `$${shipping.price.toFixed(2)}`}</span>
          </div>
          <div className="flex justify-between font-semibold text-(--text-dark) text-base">
            <span>Total</span>
            <span>${totals.total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );

  const CompleteStep = () => (
    <div className="max-w-xl mx-auto text-center space-y-6">
      <div className="space-y-2">
        <h2 className="text-3xl font-semibold text-(--text-dark)">Complete!</h2>
        <p className="text-sm text-(--text-gray)">Your order has been received</p>
      </div>
      <div className="flex items-center justify-center gap-3">
        {items.slice(0, 3).map((item, idx) => (
          <div
            key={`${item.title}-${idx}`}
            className="w-20 h-20 bg-(--image-bg) rounded flex items-center justify-center"
          >
            <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
          </div>
        ))}
      </div>
      <div className="space-y-2 text-sm text-(--text-dark)">
        <div className="flex justify-between">
          <span>Order code:</span>
          <span className="font-semibold">{orderId || "Pending"}</span>
        </div>
        <div className="flex justify-between">
          <span>Payment method:</span>
          <span className="font-semibold">Credit Card</span>
        </div>
        <div className="flex justify-between">
          <span>Total:</span>
          <span className="font-semibold">${totals.total.toFixed(2)}</span>
        </div>
      </div>
      <button
        className="bg-(--text-dark) text-white px-6 py-3 rounded-md font-semibold hover:opacity-90"
        onClick={() => navigate("/shop")}
      >
        Purchase history
      </button>
    </div>
  );

  return (
    <div className="bg-(--primary) min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-10">
        <h1 className="text-3xl font-semibold text-center mb-6">Cart</h1>
        <StepIndicator />

        {step === 0 && <CartTable />}
        {step === 1 && <CheckoutDetails />}
        {step === 2 && <CompleteStep />}
      </div>
    </div>
  );
};

export default Cart;

