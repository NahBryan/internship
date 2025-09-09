import React, { useEffect, useState } from "react";
import {
  MdNotifications,
  MdNightlight,
  MdHelp,
  MdOutput,
} from "react-icons/md";
import { useAuth } from "@/contexts/AuthContext";
import CollectorNotifications from "./NotificationBoard";
import apiClient from "./utils/apiclient";
interface User {
    id: number,
    email: string,
    phone: number,
    address: string,
    city: string,
    is_verified: boolean, 
    role: string,
    status: boolean,
    otp: number | null,
    created_at: Date,
    updated_at: Date
}
const Header = ({ isMobileMenuOpen, navItems }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const { logout,user } = useAuth();
  useEffect(()=>{
    async function fetchData(){
          await apiClient.get('/notifications')
          .then((res)=>{
            // console.log(res.data)
          })
          .catch((error)=>{
            console.error(error?.data)
          })
        }
        fetchData();
  },[])
  const quickActions = [
    { icon: MdNotifications, label: "Notifications", href: "#", badge: "3" },
    { icon: MdNightlight, label: "Dark Mode", href: "#" },
    { icon: MdHelp, label: "Help & Support", href: "#" },
  ];
  return (
    <>
      {/* Sidebar */}
      <aside
        className={`
          fixed h-screen md:sticky overflow-auto overscroll-contain  scrollbar-hide top-0 left-0 z-50 bg-white border-r border-gray-200 transition-all duration-300
          ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
          w-64 md:w-16 lg:w-64
          flex flex-col p-6 md:p-3 lg:p-6
        `}
      >
        {/* Brand */}
        <div className="mb-1 md:mb-2 lg:mb-3">
          <h2 className="text-xl font-bold md:hidden lg:block">
            CITYCLEAN <span className="text-green-600">2</span>
            <span className="text-red-600">3</span>
            <span className="text-yellow-500">7</span>
          </h2>
          <div className="hidden md:block lg:hidden text-center">
            <div className="w-8 h-8 mx-auto bg-green-600 text-white rounded font-bold flex items-center justify-center text-sm">
              CC
            </div>
          </div>
          <p className="text-sm text-gray-500 md:hidden lg:block">
            Smart City Platform
          </p>
        </div>
        <hr className="border-t border-gray-300 my-4" />

        {/* User */}
        <div className="flex items-center gap-3 mb-2 md:mb-2 lg:mb-3 md:flex-col lg:flex-row">
          <div className="w-12 h-12 md:w-8 md:h-8 lg:w-12 lg:h-12 flex items-center justify-center rounded-full bg-green-600 text-white font-bold text-sm md:text-xs lg:text-sm">
            AK
          </div>
          <div className="md:hidden lg:block">
            <h4 className="font-semibold">Welcome, {user ? user.email.split('@')[0] : 'Loading..'}</h4>
            <p className="text-sm text-gray-500">{user ? user.address : 'Loading..'}</p>
          </div>
        </div>

        {/* Nav */}
        <nav className={`flex flex-col gap-2 md:gap-3 lg:gap-3 `}>
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className={`group relative flex items-center gap-3 p-2 rounded hover:bg-green-100 md:justify-center lg:justify-start ${item.focus ? "bg-green-200" : ""}`}
              title={item.label}
            >
              <item.icon className="w-5 h-5 flex-shrink-0 text-green-700" />
              <span className="md:hidden lg:inline text-green-700">
                {item.label}
              </span>

              {/* Tablet Tooltip */}
              <div className="hidden md:block lg:hidden absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                {item.label}
              </div>
            </a>
          ))}
        </nav>
        <hr className="border-t border-gray-300 my-4" />

        {/* Quick Actions */}
        <div className="mt-1 md:mt-2 lg:mt-3 flex flex-col gap-1 md:gap-3 lg:gap-2">
          <p className="text-xs text-gray-500 mb-2 md:hidden lg:block">
            QUICK ACTIONS
          </p>
          {quickActions.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="group relative flex items-center justify-between p-2 rounded hover:bg-green-100 md:justify-center lg:justify-between"
              title={item.label}
              onClick={
                item.label === "Notifications"
                  ? () => setShowNotifications(!showNotifications)
                  : undefined
              }
            >
              <span className="flex items-center gap-2 md:justify-center lg:gap-2">
                <item.icon className="w-5 h-5 flex-shrink-0 text-green-700" />
                <span className="md:hidden lg:inline text-green-700">
                  {item.label}
                </span>
              </span>
              {item.badge && (
                <span className="bg-red-600 text-white text-xs px-2 rounded-full md:hidden lg:inline">
                  {item.badge}
                </span>
              )}

              {/* Tablet Tooltip */}
              <div className="hidden md:block lg:hidden absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                {item.label}
                {item.badge && (
                  <span className="ml-1 bg-red-500 px-1 rounded">
                    {item.badge}
                  </span>
                )}
              </div>
            </a>
          ))}
        </div>
        <hr className="border-t border-gray-300 my-4" />
        {/* Signout */}
        <div className="mt-auto pt-3 md:pt-4 lg:pt-4">
          <div className="md:hidden lg:block">
            <p className="text-sm mb-2">
              Signed in as <br />
              {user ? user.email : "Loading..."}
            </p>
          </div>
          <button className="group relative flex items-center gap-3 text-red-600 font-semibold md:justify-center lg:justify-start hover:bg-red-50 p-2 rounded-full" onClick={() => {logout(); window.location.href = '/signin'}}>
            <MdOutput className="w-5 h-5 flex-shrink-0" />
            <span className="md:hidden lg:inline">Sign Out</span>

            {/* Tablet Tooltip */}
            <div className="hidden md:block lg:hidden absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
              Sign Out
            </div>
          </button>
        </div>
      </aside>
      {/* Notification Panel */}
      {showNotifications && (
        <div className="fixed top-4 right-4 w-80 bg-white rounded-2xl shadow-2xl border border-green-200 p-6 z-50">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-800">Notifications</h3>
            <button
              onClick={() => setShowNotifications(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>
          <CollectorNotifications userId={user.id}/>  
        </div>
      )}
    </>
  );
};

export default Header;
