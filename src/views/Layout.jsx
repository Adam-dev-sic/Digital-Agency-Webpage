import React, { useState } from "react";
import Reviews from "../Components/Reviews";
import { useMediaQuery } from "react-responsive";
import { motion } from "framer-motion"; // Import Framer Motion

function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const isMobile = useMediaQuery({ maxWidth: 1024 });

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsSidebarOpen(false);
  };

  // --- Animation Variants (Reusable settings) ---
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Delay between each child item
      },
    },
  };

  return (
    <div className="py-4 px-4 md:px-10 lg:py-10 lg:px-20 xl:px-40 overflow-x-hidden relative">
      {/* --- HEADER (Slide Down) --- */}
      <motion.header
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full flex justify-between items-center relative z-50"
      >
        <div className="flex justify-start text-2xl font-black">
          <div className="w-20 h-20 md:w-24 md:h-24 lg:w-60 lg:h-60 rounded-full shrink-0">
            <img
              src="/images/freepik-linear-flat-marketing-consulting-logo-20251120134812PQ9F.png"
              className="w-full h-full rounded-full object-cover"
              alt="Logo"
            />
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex w-[70%] items-center justify-end space-x-8 text-center">
          {["home", "about", "services", "reviews"].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="text-2xl capitalize text-[#1d4167] hover:cursor-pointer font-black hover:text-orange-700 focus:text-orange-700 bg-transparent border-none transition-colors"
            >
              {item === "about" ? "About us" : item}
            </button>
          ))}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection("contact")}
            className="text-2xl font-black rounded-full w-60 h-17 
                     bg-gradient-to-r from-[#ff6600] via-[#ff8533] to-[#ff9933] 
                     text-white shadow-lg shadow-orange-400/50"
          >
            Contact Us!
          </motion.button>
        </div>

        {/* Mobile Hamburger */}
        <div className="lg:hidden">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="text-[#ff8533] focus:outline-none"
          >
            <svg
              className="w-10 h-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </motion.header>

      {/* Mobile Sidebar Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-60 transition-opacity duration-300 lg:hidden ${
          isSidebarOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsSidebarOpen(false)}
      ></div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-[80%] md:w-[60%] bg-[#f8fafc] shadow-2xl z-[70] transform transition-transform duration-300 ease-in-out lg:hidden ${
          isSidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-6">
          <div className="flex justify-end mb-8">
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="text-[#ff8533]"
            >
              <svg
                className="w-10 h-10"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          <div className="flex flex-col space-y-8 items-center">
            {/* Sidebar Links... (Standard buttons) */}
            {["home", "about", "services", "reviews"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-3xl capitalize text-[#1d4167] font-black hover:text-orange-700"
              >
                {item === "about" ? "About us" : item}
              </button>
            ))}
            <button
              onClick={() => scrollToSection("contact")}
              className="text-2xl font-black rounded-full w-full py-4 bg-gradient-to-r from-[#ff6600] via-[#ff8533] to-[#ff9933] text-white shadow-lg"
            >
              Contact Us!
            </button>
          </div>
        </div>
      </div>

      {/* --- HERO SECTION --- */}
      <section id="home" className="mt-10 lg:mt-0">
        <div className="w-full flex flex-col lg:flex-row p-2 lg:p-4 gap-10 lg:gap-0">
          {/* Hero Text (Slide from Left) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{opacity:100}}
            transition={{duration:1}}
            className="w-full lg:w-1/2 flex flex-col mt-0 lg:mt-[8%] text-center lg:text-left"
          >
            <h1 className="text-3xl md:text-4xl lg:text-6xl text-gray-950 font-semibold leading-tight">
              Welcome! Our{" "}
              <span className="text-[#ff8533]">Digital Marketing Agency </span>{" "}
              offers tailored solutions to grow
              <span className="text-[#ff8533] drop-shadow-[0_0_10px_rgba(200,100,51,0.2)]">
                {" "}
                Your Business.
              </span>
            </h1>

            {/* Mobile Image Insert */}
            {isMobile && (
              <div className="w-full relative h-80 bg-[url('/images/d0b52c2a-12b0-41eb-a737-ec6dd6e3a58c-removebg-preview.png')] bg-contain bg-no-repeat bg-top">
                <img
                  className="w-full h-full object-contain"
                  src="/images/artist-white.png"
                  alt=""
                />
              </div>
            )}

            <p className="font-bold text-lg lg:text-xl mt-6 max-md:text-center lg:mt-[10%] lg:ml-[2%] text-gray-600">
              We help businesses grow their online presence through strategic
              marketing solutions, including SEO, social media, and paid
              advertising, tailored to deliver measurable results.
            </p>

            {/* Hero Buttons (Pop In) */}
            <div className="w-full flex md:flex-row justify-center lg:justify-start gap-4 lg:space-x-10 mt-8 lg:mt-[5%]">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection("services")}
                className="text-xl lg:text-2xl font-black rounded-full w-[50%] md:w-60 h-14 lg:h-17 
                     bg-gradient-to-r from-[#ff6600] via-[#ff8533] to-[#ff9933] 
                     text-white shadow-lg shadow-orange-400/50"
              >
                Details
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection("contact")}
                className="text-xl lg:text-2xl font-black rounded-full w-[55%] md:w-60 h-14 lg:h-17 
                     bg-gradient-to-r from-[#ff6600] via-[#ff8533] to-[#ff9933] 
                     text-white shadow-lg shadow-orange-400/50"
              >
                Get Started!
              </motion.button>
            </div>
          </motion.div>

          {/* Hero Image (Slide from Right + Floating Animation) */}
          {!isMobile && (
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2 relative h-80 md:h-96 lg:h-150 bg-[url('/images/d0b52c2a-12b0-41eb-a737-ec6dd6e3a58c-removebg-preview.png')] bg-contain bg-no-repeat bg-top md:bg-center"
            >
             {/* 1. REDDIT */}
  <motion.div 
    initial={{ opacity: 0, rotate:0 , scale: 0.5 }}
    animate={{ opacity: 1, rotate:360, scale: [1, 1.15, 1] }}
    transition={{
      opacity: { duration: 1.2 }, // Fade in once
      rotate: { duration: 1.2, ease: "easeInOut", repeat:Infinity, delay:0, repeatDelay:8}, // Rotate once smoothly
      scale: { repeat: Infinity, duration: 0.9, ease: "easeInOut", delay: 0 }
    }}
    className="absolute h-20 top-15 right-1/10 2xl:right-[25%]"
  > 
    <img src="/images/Reddit.png" className="w-full h-full" alt="" />
  </motion.div>

  {/* 2. FACEBOOK */}
  <motion.div 
    initial={{ opacity: 0, rotate: 0, scale: 0.5 }}
    animate={{ opacity: 1, rotate: 360, scale: [1, 1.15, 1] }}
    transition={{
      rotate: { duration: 1.2, ease: "easeInOut", repeat:Infinity, delay:0, repeatDelay:8}, // Rotate once smoothly
      opacity: { duration: 1.2 },
      scale: { repeat: Infinity, duration: 0.9, ease: "easeInOut", delay: 0 }
    }}
    className="absolute h-20 bottom-25 right-1/30 2xl:right-1/6"
  > 
    <img src="/images/Facebook.png" className="w-full h-full" alt="" />
  </motion.div>

  {/* 3. GOLDEN LIKE (Note: Kept your -rotate-45 class, so we animate TO that angle) */}
  <motion.div 
    initial={{ opacity: 0, rotate: -45, scale: 0.5 }}
    animate={{ opacity: 1, rotate: -360, scale: [1, 1.15, 1] }} // Rotate ends at -45
    transition={{
      rotate: { duration: 1.2, ease: "easeInOut", repeat:Infinity, delay:0, repeatDelay:8}, // Rotate once smoothly
      opacity: { duration: 1.2 },
      scale: { repeat: Infinity, duration: 0.9, ease: "easeInOut", delay: 0 }
    }}
    className="absolute h-20 lg:top-1/13 lg:right-[45%] 2xl:top-0 2xl:right-1/2"
  > 
    <img src="/images/goldenlike.png" className="w-full h-full" alt="" />
  </motion.div>

  {/* 4. INSTAGRAM */}
  <motion.div 
    initial={{ opacity: 0, rotate: 0, scale: 0.5 }}
    animate={{ opacity: 1, rotate: 360, scale: [1, 1.15, 1] }}
    transition={{
      rotate: { duration: 1.2, ease: "easeInOut", repeat:Infinity, delay:0, repeatDelay:8}, // Rotate once smoothly
      opacity: { duration: 1.2 },
      scale: { repeat: Infinity, duration: 0.9, ease: "easeInOut", delay: 0 }
    }}
    className="absolute h-20 top-18 left-1/10 2xl:left-1/6"
  > 
    <img src="/images/Instagram.png" className="w-full h-full" alt="" />
  </motion.div>

  {/* 5. SNAPCHAT */}
  <motion.div 
    initial={{ opacity: 0, rotate: 0, scale: 0.5 }}
    animate={{ opacity: 1, rotate: 360, scale: [1, 1.2, 1] }}
    transition={{
      rotate: { duration: 1.2, ease: "easeInOut", repeat:Infinity, delay:0, repeatDelay:8}, // Rotate once smoothly
      opacity: { duration: 1.2 },
      scale: { repeat: Infinity, duration: 0.9, ease: "easeInOut", delay: 0 }
    }}
    className="absolute h-20 bottom-27 left-1/30 2xl:left-1/7"
  > 
    <img src="/images/Snapchat.png" className="w-full h-full" alt="" />
  </motion.div>
              <motion.img
                // animate={{ y: [0, -20, 0] }} // Floating effect
                // transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="w-full h-full relative z-50 object-contain"
                src="/images/artist-white.png"
                alt="Artist"
              />
            </motion.div>
          )}
        </div>
      </section>

      {/* --- ABOUT US SECTION --- */}
      <section id="about" className="mt-20 lg:mt-30">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
          className="w-full flex justify-center text-4xl lg:text-5xl font-black"
        >
          <h1 className="text-gray-950">
            About <span className="text-[#ff8533]">Us!</span>
          </h1>
        </motion.div>

        <div className="flex flex-col lg:flex-row mt-10 lg:mt-20 gap-10 lg:gap-15 w-full">
          {/* Image Grid (Staggered Fade In) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="w-full lg:w-[60%]"
          >
            <div className="grid grid-cols-2 md:grid-cols-2 gap-5 w-full h-full">
              <div className="space-y-5 flex flex-col">
                <motion.div
                  variants={fadeInUp}
                  className="w-full lg:h-75 rounded-3xl shadow-2xl overflow-hidden"
                >
                  <img
                    className="w-full h-full object-cover"
                    src="/images/28462.jpg"
                    alt=""
                  />
                </motion.div>
                <motion.div
                  variants={fadeInUp}
                  className="w-full lg:h-75 rounded-3xl shadow-2xl overflow-hidden"
                >
                  <img
                    className="w-full h-full object-cover"
                    src="/images/24243577_sl_033020_29450_24.jpg"
                    alt=""
                  />
                </motion.div>
              </div>
              <motion.div
                variants={fadeInUp}
                className="w-full h-80 md:h-auto rounded-3xl overflow-hidden shadow-2xl"
              >
                <img
                  className="w-full h-full object-cover"
                  src="/images/2757.jpg"
                  alt=""
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Text Content (Slide Left) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInRight}
            className="w-full lg:w-[40%] flex flex-col"
          >
            <h1 className="text-3xl lg:text-5xl font-black text-gray-950 text-center lg:text-left">
              We help businesses grow with{" "}
              <span className="text-[#ff8533]">
                Smart, Creative, and Results-Driven Ideas
              </span>
            </h1>
            <div className="lg:ml-[5%] flex flex-col w-full lg:w-[80%] mt-10 space-y-8">
              {[
                {
                  icon: "/images/search.svg",
                  text: "The world’s fastest and most accurate search experience.",
                },
                {
                  icon: "/images/writing.svg",
                  text: "World-class Creative & Professional Content Writer",
                },
                {
                  icon: "/images/statistics.svg",
                  text: "Optimize your business and unlock up to 10× growth.",
                },
              ].map((item, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2, duration: 0.5 }}
                  className="flex items-center space-x-4"
                >
                  <div className="min-h-18 max-h-18 min-w-18 max-w-18 bg-white shadow-xl shadow-gray-400 rounded-full p-2 shrink-0">
                    <img className="w-full h-full" src={item.icon} alt="" />
                  </div>
                  <h3 className="text-lg lg:text-xl font-bold text-[#1d4167]">
                    {item.text}
                  </h3>
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- SERVICES SECTION (Staggered Cards) --- */}
      <section id="services" className="mt-20 lg:mt-30">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="flex items-center justify-center text-center"
        >
          <h1 className="text-gray-950 text-4xl lg:text-5xl font-black">
            Choose our <span className="text-[#ff8533]">Best Services</span>
          </h1>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }} // Triggers when 10% is visible
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-15"
        >
          {[
            {
              img: "/images/web.svg",
              title: "Web Development",
              desc: "We build fast, secure, and scalable websites.",
            },
            {
              img: "/images/ui.svg",
              title: "UI|UX Design",
              desc: "Beautiful, intuitive, user-focused designs.",
            },
            {
              img: "/images/statistics2.svg",
              title: "SEO",
              desc: "Boost your visibility and rank higher on Google.",
            },
            {
              img: "/images/target.svg",
              title: "Digital Marketing",
              desc: "Data-driven marketing campaigns that increase reach.",
            },
          ].map((service, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              whileHover={{
                scale: 1.05,
                backgroundColor: "rgba(255, 255, 255, 0.4)",
              }}
              className="w-full shadow-slate-300 shadow-xl rounded-2xl min-h-[400px] lg:h-130 bg-slate-50/20 flex flex-col p-6 items-center space-y-6 lg:space-y-10 transition-colors duration-300"
            >
              <img
                src={service.img}
                className="w-24 h-24 lg:w-30 lg:h-30 object-contain"
                alt=""
              />
              <h1 className="text-2xl lg:text-3xl font-black text-[#1d4167] text-center leading-tight">
                {service.title}
              </h1>
              <p className="text-base lg:text-lg text-gray-700 font-bold text-center">
                {service.desc}
              </p>
              <h3 className="hover:underline text-[#1d4167] text-lg lg:text-xl font-bold hover:cursor-pointer mt-auto">
                See more
              </h3>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* --- WHY US (Numbers Pop Up) --- */}
      {!isMobile?(
      <section className="mt-20 lg:mt-30">
        <div className="w-full flex flex-col lg:flex-row gap-10">
          <div className="w-full lg:w-[50%] flex flex-col space-y-10">
            <motion.h1
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl lg:text-4xl text-gray-950 font-bold text-center lg:text-left"
            >
              Why <span className="text-[#ff8533]"> Us?</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <motion.img
                animate={{ rotate: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="max-w-12 lg:max-w-15 absolute right-0 -top-4 lg:top-10 rotate-30"
                src="/images/emoji.png"
                alt=""
              />
              <p className="font-bold text-gray-700 text-lg text-center lg:text-left">
                We focus on delivering real results through creative ideas,
                smart strategies, and modern technology.
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col items-center space-y-10 justify-center w-full"
            >
              {/* Stats Row 1 */}
              <div className="mt-10 flex w-full justify-between gap-4">
                <motion.div
                  variants={fadeInUp}
                  className="flex w-1/2 flex-col space-y-4 items-center"
                >
                  <h3 className="text-red-800 text-4xl lg:text-5xl font-black">
                    500+
                  </h3>
                  <h1 className="text-xl lg:text-2xl font-black text-red-800 text-center">
                    Projects Done
                  </h1>
                </motion.div>
                <motion.div
                  variants={fadeInUp}
                  className="flex w-1/2 flex-col space-y-4 items-center"
                >
                  <h3 className="text-cyan-600 text-4xl lg:text-5xl font-black">
                    10+
                  </h3>
                  <h1 className="text-xl lg:text-2xl font-black text-cyan-600 text-center">
                    Years Experience
                  </h1>
                </motion.div>
              </div>
              {/* Stats Row 2 */}
              <div className="flex w-full justify-between gap-4">
                <motion.div
                  variants={fadeInUp}
                  className="flex w-1/2 flex-col space-y-4 items-center"
                >
                  <h3 className="text-yellow-700 text-4xl lg:text-5xl font-black">
                    50+
                  </h3>
                  <h1 className="text-xl lg:text-2xl font-black text-yellow-700 text-center">
                    Team Members
                  </h1>
                </motion.div>
                <motion.div
                  variants={fadeInUp}
                  className="flex w-1/2 flex-col space-y-4 items-center"
                >
                  <h3 className="text-green-600 text-4xl lg:text-5xl font-black">
                    24/7
                  </h3>
                  <h1 className="text-xl lg:text-2xl font-black text-green-600 text-center">
                    Support
                  </h1>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Why Us Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-[50%] min-h-[400px] bg-[url('/images/whyusbg.png')] bg-right bg-contain bg-no-repeat"
          >
            <div className="w-full h-full flex items-center justify-center bg-[url('/images/media.png')] bg-contain bg-no-repeat bg-center">
              <img
                className="w-full h-auto max-w-[400px] lg:max-w-none lg:min-w-150 lg:min-h-150 object-cover"
                src="/images/whyus.png"
                alt=""
              />
            </div>
          </motion.div>
        </div>
      </section>
      ):(
          <section className="mt-20 lg:mt-30">
        <div className="w-full flex flex-col lg:flex-row gap-10">
          <div className="w-full lg:w-[50%] flex flex-col space-y-10">
            <motion.h1
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl lg:text-4xl text-gray-950 font-bold text-center lg:text-left"
            >
              Why <span className="text-[#ff8533]"> Us?</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <motion.img
                animate={{ rotate: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="max-w-12 lg:max-w-15 absolute left-0 sm: top-40 lg:right-0 lg:top-10 rotate-30"
                src="/images/emoji.png"
                alt=""
              />
              <p className="font-bold text-gray-700 text-lg text-center lg:text-left">
                We focus on delivering real results through creative ideas,
                smart strategies, and modern technology.
              </p>
            </motion.div>
   <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:hidden lg:w-[50%] lg:min-h-[400px] bg-[url('/images/whyusbg.png')] bg-center  bg-contain bg-no-repeat"
          >
            <div className="w-full h-full flex items-center justify-center bg-[url('/images/media.png')] bg-contain bg-no-repeat bg-center">
              <img
                className="  max-w-[400px] lg:max-w-none lg:min-w-150 lg:min-h-150 object-cover"
                src="/images/whyus.png"
                alt=""
              />
            </div>
          </motion.div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col items-center space-y-10 justify-center w-full"
            >
              {/* Stats Row 1 */}
              <div className="mt-10 flex w-full justify-between gap-4">
                <motion.div
                  variants={fadeInUp}
                  className="flex w-1/2 flex-col space-y-4 items-center"
                >
                  <h3 className="text-red-800 text-4xl lg:text-5xl font-black">
                    500+
                  </h3>
                  <h1 className="text-xl lg:text-2xl font-black text-red-800 text-center">
                    Projects Done
                  </h1>
                </motion.div>
                <motion.div
                  variants={fadeInUp}
                  className="flex w-1/2 flex-col space-y-4 items-center"
                >
                  <h3 className="text-cyan-600 text-4xl lg:text-5xl font-black">
                    10+
                  </h3>
                  <h1 className="text-xl lg:text-2xl font-black text-cyan-600 text-center">
                    Years Experience
                  </h1>
                </motion.div>
              </div>
              {/* Stats Row 2 */}
              <div className="flex w-full justify-between gap-4">
                <motion.div
                  variants={fadeInUp}
                  className="flex w-1/2 flex-col space-y-4 items-center"
                >
                  <h3 className="text-yellow-700 text-4xl lg:text-5xl font-black">
                    50+
                  </h3>
                  <h1 className="text-xl lg:text-2xl font-black text-yellow-700 text-center">
                    Team Members
                  </h1>
                </motion.div>
                <motion.div
                  variants={fadeInUp}
                  className="flex w-1/2 flex-col space-y-4 items-center"
                >
                  <h3 className="text-green-600 text-4xl lg:text-5xl font-black">
                    24/7
                  </h3>
                  <h1 className="text-xl lg:text-2xl font-black text-green-600 text-center">
                    Support
                  </h1>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Why Us Image */}
       
        </div>
      </section>
      )}
      {/* --- REVIEWS --- */}
      <motion.section
        id="reviews"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="  bg-slate-100/40 rounded-3xl lg:mt-30 relative"
      >
        <div className="max-lg:hidden w-20 h-20 absolute bottom-1/5 rotate-12 left-1/10 "><img src="/images/star.png" alt="" /></div>
        <div className="max-lg:hidden w-20 h-20 absolute top-1/20 left-1/10 rotate-40"><img src="/images/star.png" alt="" /></div>
        <div className="max-lg:hidden w-20 h-20 absolute bottom-1/20 right-1/20 rotate-90"><img src="/images/star.png" alt="" /></div>
        <div className="max-lg:hidden w-20 h-20 absolute top-1/3 right-1/30 rotate-45"><img src="/images/star.png" alt="" /></div>
        <div className="max-lg:hidden w-20 h-20 absolute top-1/4 right-1/4"><img src="/images/star.png" alt="" /></div>
        <div className="max-lg:hidden w-20 h-20 absolute bottom-0 right-1/2 rotate-45"><img src="/images/star.png" alt="" /></div>
  
        {/* <div className="w-20 h-20 absolute top-1/2"><img src="/images/star.png" alt="" /></div> */}
        {/* <div className="w-20 h-20 absolute top-1/2"><img src="/images/star.png" alt="" /></div> */}

        <div className="w-full overflow-x-hidden">
          <Reviews />
        </div>
      </motion.section>

      {/* --- FOOTER --- */}
      <motion.section
        id="contact"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="mt-20 lg:mt-30"
      >
        <div className="flex flex-col space-y-10 pb-1">
          <div className="flex flex-col lg:flex-row mt-10 justify-between w-full gap-10 lg:gap-0">
            <div className="flex flex-col items-center lg:items-center lg:w-[25%] xl:w-[25%] lg:-mt-12 lg:mr-20 space-y-4 text-center lg:text-left">
              <img
                className="w-32 h-32 lg:w-40 lg:h-40 object-contain"
                src="/images/freepik-linear-flat-marketing-consulting-logo-20251120134812PQ9F.png"
                alt=""
              />
              <h3 className="font-lg font-semibold text-gray-800">
                Digital Marketing helps your business grow online by reaching
                the right audience.
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-20 w-full lg:w-auto">
              {/* Link Columns... (Shortened for brevity, apply standard structure) */}
              <div className="flex flex-col space-y-4 text-gray-800 text-center lg:text-left">
                <h1 className="text-2xl font-bold">Company</h1>
                {["Help Center", "About", "Blog", "FAQ"].map((text) => (
                  <h3
                    key={text}
                    className="text-lg hover:text-gray-600 cursor-pointer"
                  >
                    {text}
                  </h3>
                ))}
              </div>
              <div className="flex flex-col space-y-4 text-gray-800 text-center lg:text-left">
                <h1 className="text-2xl font-bold">Legal</h1>
                {[
                  "Terms and Conditions",
                  "Support",
                  "Experts",
                  "Privacy & Policy",
                ].map((text) => (
                  <h3
                    key={text}
                    className="text-lg hover:text-gray-600 cursor-pointer"
                  >
                    {text}
                  </h3>
                ))}
              </div>

              <div className="flex flex-col space-y-4 text-gray-800 items-center lg:items-start">
                <h1 className="text-2xl font-bold flex items-center space-x-2">
                  Contact Us
                </h1>
                <h3 className="text-lg flex items-center space-x-4 hover:text-gray-600 cursor-pointer break-all">
                  <svg
                    fill="#ff7b30"
                    className="h-6 w-6 lg:h-8 lg:w-8 mr-2 shrink-0"
                    viewBox="0 0 52 52"
                  >
                    <path d="M24.9,30.1c0.6,0.6,1.5,0.6,2.1,0l22.6-21C50,8.3,49.9,7,48.3,7L3.6,7.1c-1.2,0-2.2,1.1-1.3,2.1L24.9,30.1z M50,17.3c0-1-1.2-1.6-2-0.9L30.3,32.7c-1.2,1.1-2.7,1.7-4.3,1.7s-3.1-0.6-4.3-1.6L4.1,16.4 c-0.8-0.7-2-0.2-2,0.9C2,17,2,40,2,40c0,2.2,1.8,4,4,4h40c2.2,0,4-1.8,4-4C50,34,50,21.8,50,17.3z"></path>
                  </svg>
                  contact@yourcompany.com
                </h3>
                <h3 className="text-lg flex items-center space-x-2 hover:text-gray-600 cursor-pointer">
                  <svg
                    fill="#ff7b30"
                    className="w-6 h-6 lg:w-8 lg:h-8 mr-2 shrink-0"
                    viewBox="0 0 52 52"
                  >
                    <path d="M48.5,37.9L42.4,33c-1.4-1.1-3.4-1.2-4.8-0.1l-5.2,3.8c-0.6,0.5-1.5,0.4-2.1-0.2l-7.8-7l-7-7.8 c-0.6-0.6-0.6-1.4-0.2-2.1l3.8-5.2c1.1-1.4,1-3.4-0.1-4.8l-4.9-6.1c-1.5-1.8-4.2-2-5.9-0.3L3,8.4c-0.8,0.8-1.2,1.9-1.2,3 c0.5,10.2,5.1,19.9,11.9,26.7S30.2,49.5,40.4,50c1.1,0.1,2.2-0.4,3-1.2l5.2-5.2C50.5,42.1,50.4,39.3,48.5,37.9z"></path>
                  </svg>
                  +1 (555) 123-4567
                </h3>
                <h3 className="text-lg flex items-center space-x-2 hover:text-gray-600 cursor-pointer text-center lg:text-left">
                  <svg
                    fill="#ff7b30"
                    viewBox="0 0 52 52"
                    className="w-6 h-6 lg:w-8 lg:h-8 lg:mr-2 shrink-0"
                  >
                    <path d="M26,2C15.5,2,7,10.5,7,21.1c0,13.2,13.6,25.3,17.8,28.5c0.7,0.6,1.7,0.6,2.5,0C31.5,46.3,45,34.3,45,21.1 C45,10.5,36.5,2,26,2z M26,29c-4.4,0-8-3.6-8-8s3.6-8,8-8s8,3.6,8,8S30.4,29,26,29z"></path>
                  </svg>
                  123 Main Street, City, Country
                </h3>
              </div>
            </div>
          </div>

          <div className="w-full h-0.5 bg-blue-950 opacity-50 "></div>
          <div className="flex justify-center text-center text-sm md:text-lg text-gray-600">
            <h1>@Copyrights goes to Marketix Digital Marketing 2025</h1>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

export default Layout;
