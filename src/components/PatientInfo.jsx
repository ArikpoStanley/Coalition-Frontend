import React from 'react'
import {Phone, ShieldCheck, Calendar} from "lucide-react"
import { GiFemale } from "react-icons/gi";
import LabResults from './LabResults';
const InfoRow = ({ icon, label, value }) => (
    <div className="flex items-center gap-4 ">
      <span className="mr-2 bg-gray-50 inline-block p-4 rounded-full">{icon}</span>
      <div>
        <span className="mr-2 text-[14px] text-[#072635] font-semibold">{label}:</span>
        <p className='font-semibold text-[#072635]'>{value}
        </p>
        </div>
    </div>
  );

const PatientInfo = ({ patient }) => (
  <div className='flex flex-col w-[30%] '>
  <div className="bg-white p-4 rounded-[16px] shadow mb-11">
  <img
    src={patient?.profile_picture}
    alt={patient?.name}
    className="w-48 h-48 rounded-full mx-auto mb-4"
  />
  <h2 className="text-2xl font-bold text-center my-7">{patient?.name}</h2>
  <div className="gap-6 flex flex-col">
    <InfoRow icon={<Calendar size={20} />} label="Date Of Birth" value="August 23, 1996" />
    <InfoRow icon={<GiFemale size={20} />} label="Gender" value="Female" />
    <InfoRow icon={<Phone size={20} />} label="Contact Info" value="(415) 555-1234" />
    <InfoRow icon={<Phone size={20} />} label="Emergency Contacts" value="(415) 555-5678" />
    <InfoRow icon={<ShieldCheck size={22} />} label="Insurance Provider" value="Sunrise Health Assurance" />
  </div>
  <button className="bg-[#01F0D0] px-8 py-2 my-8 rounded-[41px] font-medium mx-auto flex justify-center items-center">
    Show All Information
  </button>
</div>
<LabResults labData={patient} />
</div>
  );

  export default PatientInfo