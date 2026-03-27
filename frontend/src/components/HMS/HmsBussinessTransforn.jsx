import React from "react";
import IMSBussiness from "../../assets/bussines.png"

const HmsBussinessTransforn = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 my-10">
      <div className="relative overflow-hidden">

        {/* Background Image */}
        <img
          src={IMSBussiness}
          alt="Business"
          className="w-full h-[260px] object-cover"
        />

        {/* Blue Gradient Overlay */}
        <div
          className="absolute inset-0"
          style={{
            zIndex: 1,
            background:
              "linear-gradient(90deg, rgba(0, 82, 204, 0.85) 0%, rgba(0, 122, 255, 0.6) 60%, rgba(0, 122, 255, 0.2) 100%)",
          }}
        ></div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-12 text-white" style={{ zIndex: 2 }}>
          <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-12 text-white" style={{ zIndex: 2 }}>
            <div
              style={{ width: '100%', display: "flex", flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 20, position: "relative", height: "auto" }}
            >
              <div style={{ flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 12, display: 'flex', width: "100%" }}>
                <div className="text-3xl md:text-4xl" style={{ color: 'var(--White, white)', fontFamily: 'Public Sans', fontWeight: '700', lineHeight: 1.2, wordWrap: 'break-word', display: "block" }}>Transform Your Business Operations Today</div>
                <div className="text-sm md:text-base mb-6" style={{ color: "white", fontSize: "16px", fontWeight: 400, fontFamily: "Public Sans, sans-serif" }}>Real-time visibility across inventory, financials, and customer data. Enterprise-grade<br /> automation for sustainable growth.</div>
              </div>
              <button className="bg-white px-4 py-2 rounded-md text-sm font-medium w-fit hover:bg-gray-100 transition" style={{ color: "#2179D1", fontSize: "16px", fontFamily: "Public Sans, sans-serif", fontWeight: 500, }}>
                Book a Free Demo →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HmsBussinessTransforn;