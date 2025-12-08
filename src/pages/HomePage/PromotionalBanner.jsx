import React, { useState, useEffect } from "react";

const PromotionalBanner = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 12,
    minutes: 45,
    seconds: 5,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (value) => {
    return value.toString().padStart(2, "0");
  };

  return (
    <div className="my-12 bg-(--text-dark)">
      <div className="max-w-7xl mx-auto px-0 lg:pr-24">
        <div className="flex flex-col lg:flex-row ">
          {/* Left Section - Image (60%) */}
          <div className="lg:w-[50%] w-full relative overflow-hidden">
            <img
              src="./images/9.jpg"
              alt="Golf equipment"
              className="w-full h-full object-cover min-h-[350px] lg:min-h-[500px]"
            />
          </div>

          {/* Right Section - Promotional Text (40%) */}
          <div className="lg:w-[50%] w-full bg-(--text-dark) p-4 md:p-12 flex flex-col justify-center">
            <div className="space-y-5">
              {/* LIMITED EDITION */}
              <p className="text-(--secondary) text-sm md:text-base font-bold uppercase tracking-wider">
                LIMITED EDITION
              </p>

              {/* Main Heading */}
              <div className="space-y-2">
                <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-medium leading-tight">
                  Hurry up! 30% OFF
                </h1>
              </div>

              {/* Description */}
              <p className="text-sm md:text-lg text-white/90">
                Find clubs that are right for your game
              </p>

              {/* Countdown Timer */}
              <div className="space-y-3">
                <p className="text-white/90 text-sm md:text-base">
                  Offer expires in:
                </p>
                <div className="flex gap-2 md:gap-3">
                  {/* Days */}
                  <div className="bg-white border-2 border-white rounded-md p-3 md:p-4 min-w-[60px] md:min-w-[80px] text-center">
                    <span className="text-(--text-dark) font-bold text-lg md:text-2xl">
                      {formatTime(timeLeft.days)}
                    </span>
                  </div>
                  {/* Hours */}
                  <div className="bg-white border-2 border-white rounded-md p-3 md:p-4 min-w-[60px] md:min-w-[80px] text-center">
                    <span className="text-(--text-dark) font-bold text-lg md:text-2xl">
                      {formatTime(timeLeft.hours)}
                    </span>
                  </div>
                  {/* Minutes */}
                  <div className="bg-white border-2 border-white rounded-md p-3 md:p-4 min-w-[60px] md:min-w-[80px] text-center">
                    <span className="text-(--text-dark) font-bold text-lg md:text-2xl">
                      {formatTime(timeLeft.minutes)}
                    </span>
                  </div>
                  {/* Seconds */}
                  <div className="bg-white border-2 border-white rounded-md p-3 md:p-4 min-w-[60px] md:min-w-[80px] text-center">
                    <span className="text-(--text-dark) font-bold text-lg md:text-2xl">
                      {formatTime(timeLeft.seconds)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Shop now Button */}
              <button className="bg-(--secondary) text-(--text-dark) font-semibold px-8 py-2 rounded-sm text-sm hover:opacity-90 transition-opacity w-fit cursor-pointer">
                Shop now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromotionalBanner;


