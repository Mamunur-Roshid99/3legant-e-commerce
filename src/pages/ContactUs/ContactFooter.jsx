import React from "react";
import { CiDeliveryTruck } from "react-icons/ci";
import { FaMoneyCheckDollar } from "react-icons/fa6";
import { FaLock } from "react-icons/fa6";
import { FiPhone } from "react-icons/fi";

const perks = [
  {
    icon: <CiDeliveryTruck />,
    title: "Free Shipping",
    desc: "Orders above $200",
  },
  {
    icon: <FaMoneyCheckDollar />,
    title: "Money-back",
    desc: "30 days guarantee",
  },
  {
    icon: <FaLock />,
    title: "Secure Payments",
    desc: "Secured by Stripe",
  },
  {
    icon: <FiPhone />,
    title: "24/7 Support",
    desc: "Phone and email support",
  },
];

const ContactFooter = () => {
  return (
    <div className="bg-(--image-bg) mt-14 py-14">
      <div className="max-w-7xl mx-auto px-4 md:px-12 lg:px-24">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {perks.map((perk) => (
            <div key={perk.title} className="space-y-2">
              <div className="text-(--text-dark) text-2xl lg:text-3xl">{perk.icon}</div>
              <div className="text-(--text-dark) font-medium lg:text-xl">
                {perk.title}
              </div>
              <div className="text-(--text-gray) text-xs">{perk.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContactFooter;

