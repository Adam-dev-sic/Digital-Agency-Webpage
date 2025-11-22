// TestimonialSlider.jsx
import React from "react";
import {
  A11y,
  Navigation,
  Pagination,
  Scrollbar,
  Autoplay,
  Virtual,
} from "swiper/modules";
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import "swiper/css/bundle";
import { Star } from "lucide-react";
// import { Navigation, Pagination, Autoplay } from "swiper";
import "swiper/css";
import { useMediaQuery } from "react-responsive";
// import "swiper/css/navigation";
// import "swiper/css/pagination";

const reviews = [
  {
    id: 0,
    name: "Sophia Reynolds",
    rating: 5,
    text: "Amazing service! They helped elevate our online presence and significantly boosted our campaign performance.",
    role: "Marketing Director",
    url: "/images/smiley-businesswoman-posing-city-with-arms-crossed_23-2148767033.jpg",
  },
  {
    id: 1,
    name: "Emily Carter",
    rating: 4,
    text: "Highly recommend this agency. Their creative approach and fast turnaround made a huge impact on our brand.",
    role: "Brand & Visual Designer",
    url: "/images/IMG_1389.jpg",
  },
  {
    id: 2,
    name: "Daniel Lee",
    rating: 4,
    text: "Their strategies helped us scale our business rapidly. Truly an exceptional team!",
    role: "Entrepreneur",
    url: "/images/727.jpg",
  },
  {
    id: 3,
    name: "Michael Lawson",
    rating: 5,
    text: "A smooth experience from start to finish. The results were exactly what we needed.",
    role: "Software Engineer",
    url: "/images/2148479539.jpg",
  },
];

export default function Reviews() {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const swiper = useSwiper();
  return (
    <>
      {!isMobile ? (
        <div className="w-full bg-white/20 rounded-3xl py-4 max-w-5xl mx-auto my-12">
          <Swiper
            modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
            spaceBetween={50}
            // virtual
            slidesPerView={1}
            navigation={{
              nextEl: ".custom-next",
              prevEl: ".custom-prev",
            }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop={true}
            // pagination={{ clickable: false }}
            // scrollbar={{ draggable: false }}
            // onSlideChange={() => {
            //   console.log("slide changed!");
            // }}
            // onSwiper={(swiper) => {
            //   console.log(swiper);
            // }}
          >
            {reviews.map((review) => (
              <SwiperSlide key={review.id}>
                <div className="w-full  flex">
                  <div className="w-110 ml-[18%] h-140 flex items-center justify-center z-0 relative">
                    <img
                      src={
                        reviews[
                          (review.id - 2 + reviews.length) % reviews.length
                        ].url
                      }
                      className="absolute opacity-60 z-0 h-[80%] -rotate-20 top-15  -left-25 overflow-hidden object-right  rounded-3xl border-6 border-white  bottom-0 object-cover"
                      alt=""
                    />
                    <img
                      src={
                        reviews[
                          (review.id - 1 + reviews.length) % reviews.length
                        ].url
                      }
                      className=" absolute  opacity-80 z-10 h-[88%] -rotate-10 top-8 -left-15 overflow-hidden object-right  rounded-3xl border-6 border-white  bottom-0 object-cover"
                      alt=""
                    />

                    {/* Main image on top */}
                    <img
                      src={review.url}
                      className=" absolute inset-0 z-50 min-w-[60%] border-6 border-white h-full object-cover object-center rounded-3xl"
                      alt=""
                    />
                  </div>
                  <div className="w-[50%] flex-col flex items-center justify-center">
                    <div className="flex justify-center text-4xl text-[#ff8533] font-black w-full">
                      {/* <img className="w-20 h-20" src="/images/feedback-svgrepo-com.svg" alt="" /> */}
                      Reviews
                    </div>
                    <div className="p-6  backdrop-blur-md w-full rounded-2xl flex flex-col space-y-6">
                      <div className="flex ">
                        <img
                          className="max-h-20 max-w-20"
                          src="/images/medal.svg"
                          alt=""
                        />
                      </div>
                      <div className="flex space-x-0 text-orange-500 ">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star
                            key={i}
                            size={30}
                            fill="currentColor"
                            stroke="black"
                            strokeWidth={1}
                          />
                        ))}
                      </div>
                      <p className="text-[#1d4167] text-lg font-semibold">
                        {review.text}
                      </p>
                      <div className="flex flex-col space-y-2">
                        <h3 className="text-gray-950 font-black text-2xl">
                          {review.name}
                        </h3>
                        <h4 className="text-red-800 font-bold text-xl">
                          {review.role}
                        </h4>
                        <div className="w-full items-end flex space-x-3 justify-end">
                          <button
                            id="previous"
                            className="custom-prev bg-linear-to-tr p-3  from-[#ff6600] via-[#ff8533] to-[#ff9933] text-white text-2xl shadow-lg w-13 h-13 rounded-lg flex items-center justify-center   hover:from-[#ff8533] hover:via-[#ff9933] hover:to-[#ffb366]  z-50"
                          >
                            <img
                              className="w-full h-full"
                              src="/images/arrowleft.svg"
                              alt=""
                            />
                          </button>

                          <button className="custom-next bg-linear-to-tr  p-3 from-[#ff6600] via-[#ff8533] to-[#ff9933] text-white text-2xl shadow-lg w-13 h-13 rounded-lg flex items-center justify-center   hover:from-[#ff8533] hover:via-[#ff9933] hover:to-[#ffb366]  z-50">
                            <img
                              className="w-full h-full"
                              src="/images/arrowright.svg"
                              alt=""
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
            {/* <button>Left</button> */}
          </Swiper>
        </div>
      ) : (
        <div className="w-full bg-white/20 rounded-3xl py-4 max-w-5xl mx-auto my-12">
          <Swiper
            modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
            spaceBetween={50}
            slidesPerView={1}
            navigation={{
              nextEl: ".custom-next",
              prevEl: ".custom-prev",
            }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop={true}
          >
            {reviews.map((review) => (
              <SwiperSlide key={review.id}>
                {/* Main container: Column on mobile, Row on Large screens */}
                <div className="w-full flex flex-col lg:flex-row items-center lg:items-start">
                   <div className="flex justify-center text-4xl text-[#ff8533] font-black w-full">
                      {/* <img className="w-20 h-20" src="/images/feedback-svgrepo-com.svg" alt="" /> */}
                      Reviews
                    </div>
                  {/* --- IMAGE SECTION --- */}
                  {/* Adjusted width, height, and margins for responsiveness */}
                  <div className="w-full mt-10 lg:w-[45%] h-80 sm:h-96 lg:h-140 flex items-center justify-center relative lg:ml-[5%] mb-8 lg:mb-0">
                    {/* Background Image 1 (Furthest back) - Hidden on Mobile */}
                    
                    <img
                      src={
                        reviews[
                          (review.id - 2 + reviews.length) % reviews.length
                        ].url
                      }
                      className="hidden lg:block absolute opacity-60 z-0 h-[80%] -rotate-20 top-15 -left-25 overflow-hidden object-right rounded-3xl border-6 border-white bottom-0 object-cover"
                      alt=""
                    />

                    {/* Background Image 2 (Middle) - Hidden on Mobile */}
                    <img
                      src={
                        reviews[
                          (review.id - 1 + reviews.length) % reviews.length
                        ].url
                      }
                      className="hidden lg:block absolute opacity-80 z-10 h-[88%] -rotate-10 top-8 -left-15 overflow-hidden object-right rounded-3xl border-6 border-white bottom-0 object-cover"
                      alt=""
                    />

                    {/* Main Image (Top) - Centered on Mobile */}
                    <img
                      src={review.url}
                      className="relative lg:absolute inset-0 z-50 w-[80%] lg:w-auto h-full lg:min-w-[60%] border-6 border-white object-cover object-center rounded-3xl shadow-xl"
                      alt=""
                    />
                  </div>

                  {/* --- TEXT REVIEW SECTION --- */}
                  <div className="w-full lg:w-[50%] flex flex-col items-center justify-center px-4 lg:px-0">
                    {/* Title */}
                   

                    <div className="p-2 lg:p-6 backdrop-blur-md w-full rounded-2xl flex flex-col space-y-6 text-center lg:text-left">
                      {/* Medal Icon */}
                      <div className="flex justify-center lg:justify-start">
                        <img
                          className="max-h-16 max-w-16 lg:max-h-20 lg:max-w-20"
                          src="/images/medal.svg"
                          alt=""
                        />
                      </div>

                      {/* Stars */}
                      <div className="flex justify-center lg:justify-start space-x-0 text-orange-500">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star
                            key={i}
                            size={30}
                            fill="currentColor"
                            stroke="black"
                            strokeWidth={1}
                          />
                        ))}
                      </div>

                      {/* Review Text */}
                      <p className="text-[#1d4167] text-base lg:text-lg font-semibold">
                        "{review.text}"
                      </p>

                      {/* Author Details & Buttons */}
                      <div className="flex flex-col space-y-2">
                        <h3 className="text-gray-950 font-black text-xl lg:text-2xl">
                          {review.name}
                        </h3>
                        <h4 className="text-red-800 font-bold text-lg lg:text-xl">
                          {review.role}
                        </h4>

                        {/* Navigation Buttons */}
                        <div className="w-full flex items-center justify-center lg:justify-end space-x-3 pt-4 lg:pt-0">
                          <button className="custom-prev bg-gradient-to-tr p-3 from-[#ff6600] via-[#ff8533] to-[#ff9933] text-white text-2xl shadow-lg w-12 h-12 lg:w-13 lg:h-13 rounded-lg flex items-center justify-center hover:from-[#ff8533] hover:via-[#ff9933] hover:to-[#ffb366] transition-all z-50 cursor-pointer">
                            <img
                              className="w-6 h-6 lg:w-full lg:h-full"
                              src="/images/arrowleft.svg"
                              alt="Prev"
                            />
                          </button>

                          <button className="custom-next bg-gradient-to-tr p-3 from-[#ff6600] via-[#ff8533] to-[#ff9933] text-white text-2xl shadow-lg w-12 h-12 lg:w-13 lg:h-13 rounded-lg flex items-center justify-center hover:from-[#ff8533] hover:via-[#ff9933] hover:to-[#ffb366] transition-all z-50 cursor-pointer">
                            <img
                              className="w-6 h-6 lg:w-full lg:h-full"
                              src="/images/arrowright.svg"
                              alt="Next"
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
    </>
  );
}
