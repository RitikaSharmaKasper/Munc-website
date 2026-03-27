import React from "react";
import Bussiness from "../../assets/OurStory/Bussiness.jpg"

const Bussiness_Transform = () => {
  return (
  <div className="max-w-6xl mx-auto px-4 my-10">
  <div className="relative overflow-hidden"> {/* Added rounded-xl for better look */}

    {/* FIXED: Changed h-[260px] to min-h-[340px] for mobile, and md:h-[260px] for desktop */}
    <img
      src={Bussiness}
      alt="Business"
      className="w-full min-h-[340px] md:h-[260px] object-cover"
    />

    {/* Blue Gradient Overlay - FIXED: Ensure it covers the new height */}
    <div
      className="absolute inset-0"
      style={{
        zIndex: 1,
        background: "linear-gradient(90deg, rgba(0, 82, 204, 0.9) 0%, rgba(0, 122, 255, 0.7) 60%, rgba(0, 122, 255, 0.3) 100%)",
      }}
    ></div>

    {/* Content */}
    <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-12 text-white" style={{ zIndex: 2 }}>
      <div className="flex flex-col justify-center gap-5">
        
        <div className="flex flex-col gap-3">
          {/* HEADING */}
          <div 
            className="text-2xl md:text-4xl font-bold leading-tight" 
            style={{ fontFamily: 'Public Sans', color: 'white' }}
          >
            Transform Your Business Operations Today
          </div>
          
          {/* TEXT - Removed the <br /> for better mobile flow */}
          <div 
            className="text-sm md:text-base opacity-90" 
            style={{ fontFamily: 'Public Sans', fontWeight: 400 }}
          >
            Real-time visibility across inventory, financials, and customer data. 
            Enterprise-grade automation for sustainable growth.
          </div>
        </div>

        {/* BUTTON - Now visible because the container is taller */}
        <button 
          className="bg-white px-6 py-2.5 rounded-md text-sm font-semibold w-fit hover:bg-gray-100 transition shadow-lg" 
          style={{ color: "#2179D1", fontFamily: "Public Sans" }}
        >
          Book a Free Demo →
        </button>
        
      </div>
    </div>
  </div>
</div>
  );
};

export default Bussiness_Transform;