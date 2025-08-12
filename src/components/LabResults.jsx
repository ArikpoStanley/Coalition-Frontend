import { Download } from 'lucide-react';
import React from 'react';

const LabResults = ({ labData }) => {
  return (
    <div className="bg-white rounded-[16px] shadow-md">
      <div className="px-6 py-4">
        <h2 className="text-[#072635] text-[24px] font-bold">Lab Results</h2>
      </div>
      <div className="p-6 gap-4 flex flex-col overflow-y-auto h-44">
        {labData?.lab_results?.map((value, index) => (
          <div key={index} className="flex items-center justify-between hover:bg-[#F6F7F8]">
            <span className="text-sm font-medium text-[#072635]">{value}</span>
            <Download />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LabResults;