import React from "react";
import { IoHomeOutline } from "react-icons/io5";
import { FiPhone } from "react-icons/fi";
import { MdOutlineMailOutline } from "react-icons/md";

const contactCards = [
  {
    icon: <IoHomeOutline />,
    title: "Address",
    line1: "234 Hai Trieu, Ho Chi Minh City, Viet Nam",
  },
  {
    icon: <FiPhone />,
    title: "Contact",
    line1: "+(84) 546-6789",
  },
  {
    icon: <MdOutlineMailOutline />,
    title: "Email",
    line1: "hello@3legant.com",
  },
];

const ContactSection = () => {
  return (
    <div className="space-y-8">
      <h2 className="text-center text-3xl font-semibold text-(--text-dark) lg:text-4xl">
        Contact Us
      </h2>
      <div className="grid md:grid-cols-3 gap-4">
        {contactCards.map((card) => (
          <div
            key={card.title}
            className="bg-(--image-bg) rounded-md p-5 text-center flex flex-col items-center justify-center gap-2"
          >
            <div className="text-2xl">{card.icon}</div>
            <h3 className="text-(--text-gray) font-bold">{card.title}</h3>
            <div className="text-(--text-dark) text-sm leading-relaxed font-medium lg:text-base">
              {card.line1}
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <form className="space-y-5">
          {/* name */}
          <div className="flex flex-col gap-2">
            <label htmlFor="" className="font-bold text-(--text-gray) text-sm">
              Full Name
            </label>
            <input
              type="text"
              className="border border-(--border) rounded-md px-4 py-3 text-sm w-full placeholder:text-(--text-gray)"
              placeholder="Your Name"
            />
          </div>
          {/* email */}
          <div className="flex flex-col gap-2">
            <label htmlFor="" className="font-bold text-(--text-gray) text-sm">
              Email address
            </label>
            <input
              type="email"
              className="border border-(--border) rounded-md px-4 py-3 text-sm w-full placeholder:text-(--text-gray)"
              placeholder="Your Email"
            />
          </div>
          {/* Message */}
          <div className="flex flex-col gap-2">
            <label htmlFor="" className="font-bold text-(--text-gray) text-sm">
              Message
            </label>
            <textarea
              className="border border-(--border) rounded-md px-4 py-3 text-sm w-full h-32 resize-none placeholder:text-(--text-gray)"
              placeholder="Message"
            />
          </div>
          <button
            type="button"
            className="bg-(--text-dark) text-white px-6 py-2 rounded-md font-semibold hover:opacity-90 transition-opacity cursor-pointer"
          >
            Send Message
          </button>
        </form>

        <div className="w-full h-full min-h-[320px] rounded-md overflow-hidden border border-(--border)">
          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4363370093455!2d106.70042367666434!3d10.77879598936638!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f40914bf3a5%3A0xe4684583420a9c38!2zMjM0IEjhuqFpIFRyaeG7h3UsIFBoxrDhu51uZyA0LCBRdeG6rW4gMSwgSG_DoG5nIE3huqFpLCBWaeG7h3QgTmFt!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
            width="100%"
            height="100%"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
