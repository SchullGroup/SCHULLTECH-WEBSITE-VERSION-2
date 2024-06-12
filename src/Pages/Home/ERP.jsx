import React from "react";
import SecurityIcon from "./../../assets/securityicon";
import GrowthIcon from "./../../assets/growthicon";
import CostIcon from "./../../assets/costicon";
import ScalabilityIcon from "./../../assets/scalabilityicon";
import ERPImg from "../../assets/erp.png";

const ERP = () => {
  return (
    <div className="w-[90%] md:w-[85%] lg:w-[70%] mx-auto my-20 pt-12 py-16 px-2 md:px-0 bg-white rounded-[0.625rem] grid grid-cols-1 md:grid-cols-2">
      <div className="w-full">
        <img className="object-cover" src={ERPImg} alt="Cloud ERP" />
      </div>

      <div className="flex flex-col text-[#373737] md:pr-10">
        <p className="font-semibold text-xl md:text-2xl">
          Cloud Based ERP Deployment
        </p>
        <p>
          Our cloud-based ERP solutions, powered by Salesforce and Microsoft
          Dynamics 365, offer the perfect blend of flexibility, scalability, and
          performance to help your business thrive.
        </p>
        <p className="font-medium my-5">
          Why Choose Our Cloud-Based ERP Solutions?
        </p>
        <div className="grid grid-cols-2 gap-x-3 gap-y-9 ">
          <div className="flex items-center space-x-[0.3rem]">
            <SecurityIcon />
            <span>Security and Compliance</span>
          </div>
          <div className="flex items-center space-x-[0.3rem]">
            <GrowthIcon />
            <span>Enhanced Productivity</span>
          </div>
          <div className="flex items-center space-x-[0.3rem]">
            <ScalabilityIcon />
            <span>Scalability and Flexibility</span>
          </div>
          <div className="flex items-center space-x-[0.3rem]">
            <CostIcon />
            <span>Cost Efficiency</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ERP;
