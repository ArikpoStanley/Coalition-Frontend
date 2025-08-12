import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
} from 'chart.js';

import heart from "../assets/Heart.png"
import resp from "../assets/resp.png"
import temp from "../assets/temp.png"
import { GoTriangleDown, GoTriangleUp } from "react-icons/go";
import StatDetail from './StatDetail';
import VitalSign from './VitalSign';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip);

const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top',
    },
  },
  scales: {
    x: {
      grid: {
          display: false
      }
  },
    y: {
      min: 60,
      max: 180,
      ticks: {
        stepSize: 20, // Match the step size in the image
      },
      grid: {
        
        display: true,
        drawTicks: true,
        color: '#E3E4E6',
        borderWidth: 30, // Increase the line width
    }
    },
  },
};

const DiagnosisHistory = ({ bloodPressureData }) => (
  <div className="bg-white p-6 rounded-xl shadow-md w-[95%]">
    <h2 className="text-[#072635] text-[24px] font-bold mb-5">Diagnosis History</h2>

    <div className="bg-[#F4F0FE] p-6 rounded-[12px]">

      <div className="flex gap-4 items-start text-sm">
        <div className="w-[70%]">
        <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-[#072635]">Blood Pressure</h3>
        <select className="outline-0 text-sm bg-transparent border-0 mr-5">
          <option className='text-[#072635]'>Last 6 months</option>
        </select>
      </div>
         <div>
         <Line data={bloodPressureData} options={options} />
         </div>
        </div>
        <div className="flex flex-col gap-6 w-[30%]">
          <StatDetail label="Systolic" value="160" trend={<GoTriangleUp size={20} />} trendText="Higher than Average" />
          <div className='w-full border'></div>
          <StatDetail label="Diastolic" value="78" trend={<GoTriangleDown size={20} />} trendText="Lower than Average" />
        </div>
      </div>
    </div>

    <div className="grid grid-cols-3 gap-6 mt-6">
      <VitalSign
        icon={resp}
        title="Respiratory Rate"
        value="20 bpm"
        status="Normal"
        bgColor="bg-[#E0F3FA]"
      />
      <VitalSign
        icon={temp}
        title="Temperature"
        value="98.6°F"
        status="Normal"
        bgColor="bg-[#FFE6E9]"
      />
      <VitalSign
        icon={heart}
        title="Heart Rate"
        value="78 bpm"
        status="Lower than Average"
        statusColor="text-blue-500"
        bgColor="bg-[#FFE6E9]"
      />
    </div>
  </div>
);

export default DiagnosisHistory;
