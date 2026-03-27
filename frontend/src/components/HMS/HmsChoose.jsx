import React from "react";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import WhyImg from "../../assets/smschoose.png";

const features = [
  {
    title: "Multi-Channel Lead Capture",
    desc: "Collect leads from website, ads, calls, and social media in one system.",
  },
  {
    title: "Automated Lead Assignment",
    desc: "Assign leads to the right team instantly with smart rules and notifications.",
  },
  {
    title: "Centralized Lead Dashboard",
    desc: "Manage and track all leads from a single, easy-to-use dashboard.",
  },
  {
    title: "Sales Pipeline Management",
    desc: "Visualize lead stages and move deals smoothly from inquiry to conversion.",
  },
  {
    title: "Real-Time Conversion Insights",
    desc: "Analyze performance with live reports and conversion tracking.",
  },
  {
    title: "Follow-Up & Reminder System",
    desc: "Never miss a follow-up with automated alerts and scheduling.",
  },
  {
    title: "Team Collaboration & Tracking",
    desc: "Monitor team activities, performance, and lead handling efficiency.",
  },
   {
    title: "Seamless BMS Integration",
    desc: "Fully integrated with MUN-C Business Management Suite for unified operations.",
  },
];

const HmsChoose = () => {
  return (
    <section className="w-full py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2
          className="text-center text-4xl md:text-5xl font-bold mb-14"
          style={{ color: "#004CAF" }}
        >
          Why Choose MUN-C HMS ?
        </h2>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full lg:w-1/2 flex justify-center">
            <img
              src={WhyImg}
              alt="SMS"
              className="w-full max-w-[600px] object-contain"
            />
          </div>

          <div className="w-full lg:w-1/2">
            {features.map((item, index) => (
              <div key={index} className="flex items-start gap-3 mb-6">
                <IoMdCheckmarkCircleOutline className="text-[#1B7EFF] mt-1 text-lg flex-shrink-0" />

                <div>
                  <h4 className="text-[#1E293B] text-base mb-0 font-semibold">
                    {item.title}
                  </h4>
                  <p className="text-[#64748B] text-sm mt-0 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HmsChoose;