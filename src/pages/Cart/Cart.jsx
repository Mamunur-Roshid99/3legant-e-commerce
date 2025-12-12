import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import CartTable from "./CartTable";
import CheckoutDetails from "./CheckoutDetails";
import CompleteStep from "./CompleteStep";
import StepIndicator from "./StepIndicator";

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
  const [orderItems, setOrderItems] = useState([]);
  const navigate = useNavigate();
  
  useEffect(() => {
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }, 100);
  }, []);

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

  return (
    <div className="bg-(--primary) min-h-screen py-14">
      <div className="max-w-7xl mx-auto px-4 md:px-12 lg:px-24">
        <h1 className="text-3xl font-medium text-center mb-8 lg:text-5xl">
          {step === 0 && "Cart"}
          {step === 1 && "Checkout"}
          {step === 2 && "Complete"}
        </h1>
        <StepIndicator step={step} />

        {step === 0 && (
          <CartTable
            items={items}
            removeItem={removeItem}
            updateQuantity={updateQuantity}
            shippingOptions={shippingOptions}
            shipping={shipping}
            setShipping={setShipping}
            totals={totals}
            couponApplied={couponApplied}
            setCouponApplied={setCouponApplied}
            proceedToCheckout={() => {
              if (items.length === 0) return;
              setStep(1);
            }}
            navigate={navigate}
          />
        )}
        {step === 1 && (
          <CheckoutDetails
            items={items}
            setStep={setStep}
            placeOrder={() => {
              const id = Math.floor(Math.random() * 1_000_000_000);
              setOrderItems(items);
              setOrderId(id);
              setStep(2);
              clearCart();
            }}
            shipping={shipping}
            totals={totals}
            couponApplied={couponApplied}
            setCouponApplied={setCouponApplied}
          />
        )}
        {step === 2 && (
          <CompleteStep
            items={orderItems}
            orderId={orderId}
            totals={totals}
            navigate={navigate}
          />
        )}
      </div>
    </div>
  );
};

export default Cart
