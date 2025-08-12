import React from "react";
import { GoTriangleDown, GoTriangleUp } from "react-icons/go";
const VitalSign = ({ icon, title, value, status, bgColor }) => (
    <div className={`p-5 rounded-lg shadow-md ${bgColor}`}>
      <div className="flex flex-col">
        <div className="w-20 h-20 rounded-full ">
          <img src={icon} alt={title} />
        </div>
        <h3 className="font-semibold mt-4">{title}</h3>
      </div>
      <p className="text-3xl font-bold">{value}</p>
    <div className="flex items-center mt-4 gap-1">
      <p>{status === "Lower than Average"? <GoTriangleDown /> : ""}</p>
    <p className={`text-sm text-[#072635] font-medium `}>{status}</p>
    </div>
    </div>
  );

  export default VitalSign