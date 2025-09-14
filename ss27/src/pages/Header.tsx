import React from "react";
import { NavLink } from "react-router-dom";

function Header() {
  const activeClass = "bg-red-500 text-white font-semibold px-4 py-2 rounded";
  const inactiveClass = "text-black px-4 py-2";
  return (
    <div className="flex justify-center items-center">
      <div className="mr-4">
        <NavLink
          to="/home"
          end
          className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
        >
          Home
        </NavLink>
      </div>
      <div className="mr-4">
        <NavLink
          to="/detail"
          className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
        >
          Detail
        </NavLink>
      </div>
      <div className="mr-4">
        <NavLink
          to="/product"
          className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
        >
          Product
        </NavLink>
      </div>
    </div>
  );
}

export default Header;
