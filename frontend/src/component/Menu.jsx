import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Menu({ closeMobile }) {
  const links = [
    { to: "/", label: "Dashboard" },
    { to: "/add-department", label: "Departments" },
    { to: "/add-employee", label: "Employees" },
    { to: "/add-salary", label: "Process Payroll" },
    { to: "/report", label: "Payroll Report" },
    { to: "/logout", label: "Logout" },
  ];

  const baseStyle = "flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-150";
  const activeStyle = `${baseStyle} bg-teal-600 text-white shadow-md`;
  const inactiveStyle = `${baseStyle} text-slate-300 hover:bg-slate-800 hover:text-white`;

  return (
    <>
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          onClick={closeMobile}
          className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}
        >
          {link.label}
        </NavLink>
      ))}
    </>
  );
}