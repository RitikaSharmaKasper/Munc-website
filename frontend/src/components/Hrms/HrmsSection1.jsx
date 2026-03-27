import React, { useState } from "react";
// import { FaArrowRightLong } from "react-icons/fa6";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import HrmsHomeImg from "../../assets/HrmsImg/HomeImg.png";
import "./hrms.css";
import B_IMS from "../../assets/HrmsImg/BROWSER-HRMS.png";
import Cloud1 from "../../assets/HrmsImg/cloud1.png";
import Cloud2 from "../../assets/HrmsImg/cloud2.png";
import Green from "../../assets/HrmsImg/green.png";
import GreenA from "../../assets/HrmsImg/greenArrow.png";
import Pink from "../../assets/HrmsImg/pink.png";
import PinkA from "../../assets/HrmsImg/pinkArrow.png";
import Orange from "../../assets/HrmsImg/orange.png";
import Contact from "../../components/navbar/Contact";

const HrmsSection1 = () => {
    const [showForm, setShowForm] = useState(false);
  
  return (
    <>
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          overflow: "hidden",
          paddingTop: "40px",
        }}
      >
        {/* BACKGROUND */}
        <div
          className="
            h-[700px]
            sm:h-[720px]
            md:h-[750px]
            lg:h-[650px]
            xl:h-[820px]
            2xl:h-[850px]
          "
          style={{
            borderBottomLeftRadius: "50%",
            borderBottomRightRadius: "50%",
            background: "linear-gradient(47deg, #4DB5FF 0%, #004CAF 100%)",
            zIndex: 1,
            width: "200%",
          }}
        />

        {/* CONTENT */}
        <div
          id="header-section"
          className="min-h-screen relative flex items-center w-full"
          style={{ position: "absolute", zIndex: 2 }}
        >
          {/* CLOUDS */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="absolute top-[20%] left-0">
              <img src={Cloud1} className="w-[180px] sm:w-[250px] md:w-[300px] lg:w-[450px]" />
            </div>

            <div className="absolute top-[15px] right-0">
              <img src={Cloud2} className="w-[250px] sm:w-[350px] md:w-[450px] lg:w-[700px]" />
            </div>
          </div>

          {/* MAIN */}
          <div className="relative z-10 flex flex-col lg:flex-row items-center w-full max-w-[1440px] 2xl:max-w-[1800px] 3xl:max-w-[2200px] mx-auto mt-16 md:mt-16 lg:mt-20 px-4 md:px-6">

            {/* LEFT */}
            <div className="text-white flex flex-col w-full lg:w-2/5 text-center lg:text-left items-center lg:items-start lg:pl-[90px]">

              {/* TABS */}
              <div className="flex flex-wrap gap-1.5 sm:gap-2 md:gap-2.5 lg:gap-3 justify-center lg:justify-start">
                {["Manage Inventory", "Happier Teams", "Seamless Growth"].map((item) => (
                  <div key={item} className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white/10 rounded-full">
                    <span className="text-white text-[10px] sm:text-[11px] md:text-[13px] whitespace-nowrap">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* CONTENT */}
              <div className="mt-4 md:mt-5 lg:mt-6 flex flex-col gap-3 md:gap-4 lg:gap-5 items-center lg:items-start">

                {/* HEADING */}
                <div
                  className="
                    font-bold 
                    text-[27px] 
                    sm:text-[20px] 
                    md:text-[25px] 
                    lg:text-[26px] 
                    xl:text-[40px] 
                    2xl:text-[48px] 
                    3xl:text-[56px] 
                    leading-tight 
                    text-start lg:text-left
                  "
                  style={{ letterSpacing: 1.1, maxWidth: "520px" }}
                >
                   Human Resource Management System
                </div>

                {/* PARAGRAPH */}
                <div
                  className="
                    text-[#E5F5FF] 
                    text-[11px] 
                    sm:text-[12px] 
                    md:text-[13px] 
                    lg:text-[14px] 
                    xl:text-[17px] 
                    2xl:text-[18px] 
                    3xl:text-[20px] 
                    leading-relaxed 
                    text-start lg:text-left
                  "
                  style={{ maxWidth: "500px" }}
                >
                   Your people are the heart of your business — and managing them should be simple.
                  With MUN-C HR Management Software (HRMS), you can take control of your workforce
                  with clarity and confidence. From new hires to payroll, performance, and beyond —
                  everything runs smoothly through one intelligent platform designed for modern businesses.
                </div>

                {/* BUTTON */}
                <div
                  onClick={() => setShowForm(true)}
                  className="px-4 py-2 bg-white inline-flex items-center justify-center cursor-pointer w-fit"
                >
                  <span className="text-[#0079FE] text-[11px] sm:text-[12px] md:text-[14px] lg:text-[13px] whitespace-nowrap">
                    Book a Free Demo
                  </span>
                </div>

              </div>
            </div>

            {/* RIGHT IMAGE + SHAPES */}
            <div className="flex w-full lg:w-3/5 justify-center lg:justify-end items-center mt-6 md:mt-8 lg:mt-0 relative lg:pr-[40px] xl:pr-[60px] 2xl:pr-[80px]">

              {/* IMAGE */}
              <img
                src={B_IMS}
                alt="ImsImg"
                className="
                  w-[100%] 
                  sm:w-[600px] 
                  md:w-[650px] 
                  lg:w-[1250px] 
                  xl:w-[1200px] 
                  2xl:w-[1350px]
                  3xl:w-[1500px]
                  h-auto object-contain
                "
              />
 
 
               {/* GREEN */}
               <img
                 src={Green}
                 className="
                   absolute 
                   top-[-15%] sm:top-[-14%] md:top-[-15%] lg:top-[-17%] xl:top-[-18%]
                   right-[60%] sm:right-[70%] md:right-[70%] lg:right-[60%] xl:right-[65%]
                   w-[55px] sm:w-[60px] md:w-[90px] lg:w-[110px] xl:w-[130px]
                 "
               />
 
               {/* ORANGE */}
               <img
                 src={Orange}
                 className="absolute bottom-[-8%] right-[8%] w-[60px] sm:w-[60px] md:w-[100px] lg:w-[130px]"
               />
 
               {/* PINK */}
               <img
                 src={Pink}
                 className="absolute bottom-[-12%] left-[1%] w-[60px] sm:w-[60px] md:w-[100px] lg:w-[130px]"
               />
 
             </div>
            </div>

          </div>
        </div>
    

      <Contact setShowForm={setShowForm} showForm={showForm} />
    </>
  );
};

export default HrmsSection1;
