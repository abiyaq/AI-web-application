import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Sidebar from "../Components/Sidebar";
import { SignIn,  useUser } from "@clerk/clerk-react";

const Layout = () => {

  const navigate = useNavigate();
  const [sidebar, setSidebar] = useState(false)
  const { user } = useUser();

  return user ? (
    <div className="flex flex-col items-start justify-start h-screen">

      <nav className="w-full px-8 min-h-14 flex items-center justify-between
        border-b border-gray-200 ">
        <img src={assets.logo} alt="" className="cursor-pointer w-32 sm:w-44" onClick={() => navigate('/')} />
        {
          sidebar
            ? <X onClick={() => setSidebar(false)} className="w-6 h-6 text-gray-600 sm:hidden cursor-pointer" />
            : <Menu onClick={() => setSidebar(true)} className="w-6 h-6 text-gray-600 sm:hidden cursor-pointer" />
        }
      </nav>

      <div className="flex w-full flex-1 h-full">

        
        <Sidebar sidebar={sidebar} setSidebar={setSidebar} />

        <div className="flex-1 bg-neutral-50 overflow-y-auto sm:ml-60">
          <div className=" max-w-6xl mx-auto p-6">
            <Outlet />
          </div>
        </div>

      </div>
    </div>
  ) : (
    <div className="flex items-center justify-center h-screen">
      <SignIn />
    </div>
  )
}

export default Layout;
