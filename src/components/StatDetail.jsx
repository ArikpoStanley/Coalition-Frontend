import React from 'react'
const StatDetail = ({ label, value, color, trend, trendText }) => (
    <div>
      <div className='flex gap-2 items-center text-[#072635] font-semibold'>
        <div className={label === "Systolic"? `bg-[#E66FD2] border border-white h-4 w-4 rounded-full` : `bg-[#8C6FE6]  border border-white h-4 w-4  rounded-full`}></div>
        <p className="font-semibold">{label}</p>
      </div>
      <p className={`text-2xl font-bold my-3  ${color}`}>{value}</p>
      <div className='flex'>
      <span>{trend}</span>
      <p className="text-sm text-[#072635] font-semibold"> {trendText}</p>
      </div>
    </div>
  );

  export default StatDetail