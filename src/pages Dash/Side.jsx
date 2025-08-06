// Side.jsx

import { NavLink, Outlet } from "react-router-dom";
import { useState } from "react";
import Sideitem from "./Sideitem";

function Side() {
  const [isOpen, setOpen] = useState(true);

  function toggleSidebar() {
    setOpen(!isOpen);
  }

  return (
    <div className="flex">
      {/* Sidebar */}
      <div
        className={`fixed top-0 mt-[64px] left-0 h-screen  text-white shadow-lg transition-all duration-500 z-20
        ${isOpen ? "w-[250px]" : "w-[70px]"}`}
      >
        {/* Toggle Icon */}
        <div className="flex justify-end p-4">
          <i
            onClick={toggleSidebar}
            className={`fa-solid ${
              isOpen ? "fa-xmark" : "fa-bars"
            } text-2xl cursor-pointer`}
          ></i>
        </div>

        {/* Links */}
        <div className="flex flex-col mt-8 space-y-6 pl-4 pr-2">
          <NavLink to="/dash">
            <Sideitem icon="fa-solid fa-calendar" name={isOpen ? "Dashboard" : ""} />
          </NavLink>
          <NavLink to="/product">
            <Sideitem icon="fa-solid fa-p" name={isOpen ? "Product" : ""} />
          </NavLink>
          <NavLink to="/services">
            <Sideitem icon="fa-solid fa-briefcase" name={isOpen ? "Services" : ""} />
          </NavLink>
          <NavLink to="/users">
            <Sideitem icon="fa-solid fa-user" name={isOpen ? "Parent" : ""} />
          </NavLink>
          <NavLink to="/attendance">
            <Sideitem icon="fa-solid fa-calendar-days" name={isOpen ? "Attendance" : ""} />
          </NavLink>
          <NavLink to="/help">
            <Sideitem icon="fa-brands fa-hire-a-helper" name={isOpen ? "Help" : ""} />
          </NavLink>
        </div>
      </div>

      {/* Main Content */}
      <div
        className={`transition-all duration-500 min-h-screen p-6 bg-gray-100 ${
          isOpen ? "ml-[250px]" : "ml-[70px]"
        } w-full`}
      >
        <Outlet />
      </div>
    </div>
  );
}

export default Side;
