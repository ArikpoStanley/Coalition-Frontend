import React from 'react';

const DiagnosticList = ({ diagnosticData }) => {
  return (
    <div className="p-8 ">
      <div className="max-h-44 overflow-y-scroll">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-100 rounded-full">
              <th className="px-6 py-3 rounded-l-full font-medium ">Problem/Diagnosis</th>
              <th className="px-6 py-3 font-medium ">Description</th>
              <th className="px-6 py-3 font-medium rounded-r-full">Status</th>
            </tr>
          </thead>
          <tbody className='overflow-y-scroll'>
            {diagnosticData?.diagnostic_list?.map((value,index) => (
              <tr key={index} className="border-b">
                <td className="px-6 py-4 text-sm font-medium text-[#072635]">{value.name}</td>
                <td className="px-6 py-4 text-sm font-medium text-[#072635]">{value.description}</td>
                <td className="px-6 py-4 text-sm font-medium text-[#072635]">{value.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DiagnosticList