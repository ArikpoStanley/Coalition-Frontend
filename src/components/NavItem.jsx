import React from "react"

 const NavItem = ({ icon, label, active = false }) => (
    <a
    onClick={()=> active = true}
      href="#"
      className={`flex items-center px-3 py-2 rounded-[50px] text-sm font-medium ${
        active
          ? 'bg-[#01F0D0]'
          : ' hover:bg-gray-100 hover:text-gray-900'
      }`}
    >
      <span className="mr-2">{icon}</span>
      {label}
    </a>
  );
  
  export default NavItem