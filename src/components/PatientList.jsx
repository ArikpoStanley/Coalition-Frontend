import { Search, Ellipsis } from 'lucide-react';

const PatientList = ({ patients, onSelectPatient }) => (
  <div className="h-[114.5vh] w-[30%] bg-white p-4 rounded-xl shadow flex flex-col">
    {/* Header */}
    <div className="flex justify-between items-center pt-2 mb-8">
      <h2 className="text-[#072635] text-[24px] font-bold">Patients</h2>
      <Search size={18} />
    </div>

    {/* Scrollable Patient List */}
    <ul className="flex-1 overflow-y-auto">
      {patients.map((patient, index) => (
        <div
          key={index}
          className={`flex items-center justify-between px-2 py-4  rounded-lg cursor-pointer hover:bg-[#f3fffd] ${
            patient.name === "Jessica Taylor" ? 'bg-[#D8FCF7]' : 'bg-white'
          }`}
          onClick={() => onSelectPatient(patient)}
        >
          <li className="flex items-center w-full ">
            <img
              src={patient.profile_picture}
              alt={patient.name}
              className="w-12 h-12 rounded-full mr-3"
            />
            <div>
              <p className="font-semibold">{patient.name}</p>
              <p className="text-sm text-gray-600">{`${patient.gender}, ${patient.age}`}</p>
            </div>
          </li>
          <Ellipsis />
        </div>
      ))}
    </ul>
  </div>
);

export default PatientList;
