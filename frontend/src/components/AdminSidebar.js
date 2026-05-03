import React, { useState,useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LOGO_WIDE_SRC, LOGO_ICON_SRC } from '../config/branding';
import "./Sidebar.css"

export const AdminSidebar = ({ setSelectedComponent }) => {
    const [collapsed, setCollapsed] = useState(false);
    useEffect(() => {
        const handleResize = () => {
            setCollapsed(window.innerWidth < 1180);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    const toggleSidebar = () => setCollapsed(!collapsed);

    const handleMenuItemClick = (item) => {
        setSelectedComponent(item);
    };

    return (
        <div id="sidebar-bg" className={`transition-all duration-300 ${collapsed ? 'w-16 min-w-16 max-w-16' : 'w-64 min-w-64 max-w-64'} min-h-screen bg-black text-white flex flex-col`}>
        <div
            className={`${collapsed ? 'flex flex-col items-center gap-2 py-3 px-2' : 'flex items-center justify-between p-5'}`}
            id="logo-bg"
        >
                <div className="logo shrink-0">
                    <Link to="/admin-dashboard" title="RU Novel — Admin">
                        <img
  src={collapsed ? LOGO_ICON_SRC : LOGO_WIDE_SRC}
  alt="RU Novel"
  className={
    collapsed
      ? 'h-20 w-14 object-contain mx-auto'
      : 'mt-2 max-h-[80px] w-auto'
  }
/>

                    </Link>
                </div>
                <div className="toggle-button">
                       <button onClick={toggleSidebar} className="flex items-center">
                          <i className={`fas ${collapsed ? 'fa-chevron-right' : 'fa-chevron-left '} text-gray-500  hover:text-blue-400 text-md`}></i>
                          <i className={`fas ${collapsed ? 'fa-chevron-right' : 'fa-chevron-left '} text-gray-400 hover:text-blue-400 text-md`}></i>
                        </button>
                </div>
            </div>
            <ul className={`menu-nav flex-1 ${collapsed ? 'flex-col justify-center' : 'flex-col items-start'} mt-5 pl-[16px] pr-5`}>
                {['Admin Dashboard', 'Manage Employees', 'Submissions', 'Transactions', 'Advertising', 'UTM Tags','Borders','Notes'].map((item, index) => (
                    <li key={index} className="menu-item w-full">
                        <button onClick={() => handleMenuItemClick(item)} className={`menu-link p-2 flex ${collapsed ? 'justify-center' : 'justify-start'} items-center`}>
                            <i className={`fas ${['fa-th', 'fa-user-plus', 'fa-plus-square', 'fas fa-file-invoice', 'fa-ad', 'fa-pen-fancy',"fas fa-portrait",'fa-sticky-note'][index]} mr-2 md:mr-4 text-gray-500 hover:text-blue-400 `}></i>
                            {!collapsed && <span>{item}</span>}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};
// 'Admin Dashboard', 'Manage Employees', 'Submissions', 'Transactions', 'Advertising', 'UTM Tags','Borders','Notes'
// 'fa-th', 'fa-user-plus', 'fa-plus-square', 'fas fa-file-invoice', 'fa-ad', 'fa-pen-fancy',"fas fa-portrait",'fa-sticky-note'