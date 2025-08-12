import React, {useEffect, useState} from 'react';
import axios from 'axios';
import NavItem from '../components/NavItem';
import PatientList from '../components/PatientList';
import PatientInfo from '../components/PatientInfo';
import DiagnosisHistory from '../components/DiagnosisHistory';
import woman from "../assets/woman.png"
import logo from "../assets/logo.png"
import { GoHome } from "react-icons/go";
import DiagnosticList from '../components/DiagnosticList';
import { MessageSquare, Settings, EllipsisVertical, Calendar, PanelTop } from 'lucide-react';

const UserIcon = () => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="23.733" height="17" viewBox="0 0 23.733 17">
  <path id="group_FILL0_wght300_GRAD0_opsz24" d="M71.925-757.892a2.855,2.855,0,0,1,.464-1.6,3.165,3.165,0,0,1,1.24-1.1,17.938,17.938,0,0,1,3.335-1.251,14.514,14.514,0,0,1,3.685-.44,14.514,14.514,0,0,1,3.685.44,17.938,17.938,0,0,1,3.335,1.251,3.165,3.165,0,0,1,1.24,1.1,2.855,2.855,0,0,1,.464,1.6v.819a1.721,1.721,0,0,1-.516,1.235,1.677,1.677,0,0,1-1.251.532H73.692a1.7,1.7,0,0,1-1.251-.516,1.7,1.7,0,0,1-.516-1.252v-.819Zm21.966,2.586H91.249a3.637,3.637,0,0,0,.334-.852,3.69,3.69,0,0,0,.115-.915v-.962a4.528,4.528,0,0,0-.561-2.183A5.286,5.286,0,0,0,89.547-762a12.241,12.241,0,0,1,2.221.54,14.907,14.907,0,0,1,2.006.865,4.143,4.143,0,0,1,1.392,1.134,2.32,2.32,0,0,1,.491,1.425v.962a1.7,1.7,0,0,1-.516,1.252A1.7,1.7,0,0,1,93.891-755.306Zm-13.242-8.858a3.92,3.92,0,0,1-2.875-1.2,3.92,3.92,0,0,1-1.2-2.875,3.92,3.92,0,0,1,1.2-2.875,3.92,3.92,0,0,1,2.875-1.2,3.92,3.92,0,0,1,2.875,1.2,3.92,3.92,0,0,1,1.2,2.875,3.92,3.92,0,0,1-1.2,2.875A3.92,3.92,0,0,1,80.649-764.164Zm10.043-4.071a3.92,3.92,0,0,1-1.2,2.875,3.92,3.92,0,0,1-2.875,1.2,3.571,3.571,0,0,1-.5-.045,4.365,4.365,0,0,1-.5-.1,6.169,6.169,0,0,0,1.058-1.835,6.037,6.037,0,0,0,.37-2.094,5.864,5.864,0,0,0-.377-2.086,6.724,6.724,0,0,0-1.05-1.841,2.173,2.173,0,0,1,.5-.116,4.7,4.7,0,0,1,.5-.027,3.92,3.92,0,0,1,2.875,1.2A3.92,3.92,0,0,1,90.692-768.235ZM73.67-757.051H87.628v-.841a1.175,1.175,0,0,0-.182-.649,1.517,1.517,0,0,0-.578-.5,13.719,13.719,0,0,0-2.957-1.122,13.379,13.379,0,0,0-3.261-.381,13.379,13.379,0,0,0-3.261.381,13.719,13.719,0,0,0-2.957,1.122,1.517,1.517,0,0,0-.578.5,1.175,1.175,0,0,0-.182.649Zm6.979-8.858a2.24,2.24,0,0,0,1.643-.683,2.24,2.24,0,0,0,.683-1.643,2.24,2.24,0,0,0-.683-1.643,2.24,2.24,0,0,0-1.643-.683,2.24,2.24,0,0,0-1.643.683,2.24,2.24,0,0,0-.683,1.643,2.24,2.24,0,0,0,.683,1.643A2.24,2.24,0,0,0,80.649-765.909ZM80.649-757.051ZM80.649-768.235Z" transform="translate(-71.925 772.306)" fill="#072635"/>
</svg>
  )
}

const MedicalDashboard = () => {
const [patients, setPatients] = useState([]);
useEffect(() => {
  const username = 'coalition';
  const password = 'skills-test';
  
  // Create a base64 encoded string of username:password
  const token = btoa(`${username}:${password}`);
  
  axios.get('https://fedskillstest.coalitiontechnologies.workers.dev', {
    headers: {
      'Authorization': `Basic ${token}`
    }
  })
  .then(response => {
    setPatients(response.data)
  })
  .catch(error => {
    console.error('Error fetching data:', error);
  });
}, [])

const patient = patients.find(p => p.name === "Jessica Taylor")
const [labels, setLabels] = useState()
const p = []

useEffect(()=>{
patient?.diagnosis_history.map((history, index)=>{
  p.push(history.month.substring(0, 3) + ", " + history.year)
  p.splice(6)
  p.reverse()
  setLabels(p)
})

}, [])

const bloodPressureData = {
  labels: ['Oct, 2023', 'Nov, 2023', 'Dec, 2023', 'Jan, 2024', 'Feb, 2024', 'Mar, 2024'],
  datasets: [
    {
      label: 'Systolic',
      data: [120, 150, 165, 115, 140, 160], // Adjusted data points for smooth curve
      borderColor: '#C26EB4', // Pink color for the Systolic line
      backgroundColor: '#C26EB4', // Transparent background
      borderWidth: 3, // Line width
      tension: 0.5, // Smooth curve
      pointRadius: 8, // Normal node size
      pointHoverRadius: 8, // Size when hovered
      pointBackgroundColor: '#E66FD2', // Node color
      pointBorderColor:"white",
      pointBorderWidth: 1
    },
    {
      label: 'Diastolic',
      data: [100, 80, 105, 85, 75, 90], // Adjusted data points
      borderColor: '#7E6CAB', // Purple color for the Diastolic line
      backgroundColor: 'rgba(140, 111, 230, 0.2)', // Transparent background
      borderWidth: 3, // Line width
      tension: 0.5, // Smooth curve
      pointRadius: 8, // Normal node size
      pointHoverRadius: 8, // Size when hovered
      pointBackgroundColor: '#8C6FE6', // Node color
      pointBorderColor:"white",
      pointBorderWidth: 1
    },
  ],
};


const [selectedPatient, setSelectedPatient] = React.useState(patients[0]);

  return (
    <div className="bg-gray-100 p-5">
      <header className="bg-white shadow mx-auto rounded-[45px] ">
        <div className=" py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center">
            <img src={logo} alt="Tech.Care logo" className="" />
          
          </div>
          <nav className="flex gap-5">
            <NavItem icon={<GoHome size={20} />} label="Overview" />
            <NavItem icon={UserIcon()} label="Patients" active />
            <NavItem icon={<Calendar size={20} />} label="Schedule" />
            <NavItem icon={<MessageSquare size={20} />} label="Message" />
            <NavItem icon={<PanelTop size={20} />} label="Transactions" />
          </nav>
          <div className="flex items-center gap-2">
            <img src={woman} alt="Dr. Jose Simmons" className="w-10 h-10 rounded-full" />
            <div>
              <p className="font-semibold">Dr. Jose Simmons</p>
              <p className="text-sm text-gray-600">General Practitioner</p>
            </div>
            <div className='border h-10 mx-2'></div>
            <div className='flex items-center'>
              <Settings className='cursor-pointer' />
              <EllipsisVertical className='cursor-pointer' />
            </div>
          </div>
        </div>
      </header>

      <main className="py-6 ">
        <div className="flex">
          <PatientList
            patients={patients}
            selectedPatient={patients[0]}
            onSelectPatient={setSelectedPatient}
          />
          <div className="w-3/5 ml-10">
            <DiagnosisHistory bloodPressureData={bloodPressureData} />

            <div className="mt-10 bg-white rounded-[16px] shadow-md w-[95%] font-bold">
            <div className="px-6 py-4 ">
            <h2 className="text-[24px] text-[#072635] font-bold ">Diagnostic List</h2>
            </div >
              <DiagnosticList diagnosticData={patient} />
            </div>
          </div>
            <PatientInfo patient={patient} />
        </div>
      </main>
    </div>
  );
};


export default MedicalDashboard;