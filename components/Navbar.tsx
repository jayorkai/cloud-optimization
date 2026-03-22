"use client"; // Required for usePathname to work

import { 
  LayoutGrid, 
  BarChart2, 
  Zap, 
  Calendar, 
  Cloud, 
  Search, 
  Bell, 
  Settings, 
  ChevronDown, 
} from "lucide-react";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  // Helper function to check if link is active
  const isActive = (path: string) => pathname === path;

  // Shared classes for Nav Items
  const navItemBase = "flex items-center gap-2 px-6 h-full transition-all cursor-pointer border-b-2 font-bold text-[15px]";
  const activeStyles = "bg-[#f8faff] border-blue-600 text-blue-600";
  const inactiveStyles = "border-transparent text-slate-500 hover:text-blue-600 hover:border-blue-600";

  return (
    <nav className="w-full bg-white border-b border-gray-200 px-8 flex items-center justify-between h-[72px]">
      {/* Left Section */}
      <div className="flex items-center gap-12 h-full">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-sm">
            <Cloud className="text-white w-6 h-6" />
          </div>
          <span className="text-[22px] font-bold tracking-tight" style={{color:"#257BF4FF"}}>
            Cost Optimisation
          </span>
        </div>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center h-full">
          
          {/* Overview Link */}
          <Link href="/" className="h-full">
            <div className={`${navItemBase} ${isActive('/') ? activeStyles : inactiveStyles}`}>
              <LayoutGrid size={18} />
              <span>Overview</span>
            </div>
          </Link>

          {/* Explorer Link */}
          <Link href="/CostExplorer" className="h-full">
            <div className={`${navItemBase} ${isActive('/CostExplorer') ? activeStyles : inactiveStyles}`}>
              <BarChart2 size={18} />
              <span>Explorer</span>
            </div>
          </Link>

          {/* Recommendations Link */}
          <Link href="/Recommendations" className="h-full">
            <div className={`${navItemBase} ${isActive('/Recommendations') ? activeStyles : inactiveStyles}`}>
              <Zap size={18} />
              <span>Recommendations</span>
            </div>
          </Link>

        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-[#f1f5f9] border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-100">
            <Calendar size={16} className="text-gray-500" />
            Last 30 Days
            <ChevronDown size={16} className="text-gray-400 ml-1" />
          </button>

          <button className="flex items-center gap-2 px-4 py-2.5 bg-[#f1f5f9] border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-100">
            <Cloud size={16} className="text-blue-500" />
            Production AWS
            <ChevronDown size={16} className="text-gray-400 ml-1" />
          </button>
        </div>

        <div className="h-8 w-[1px] bg-gray-200 mx-2" />

        <div className="flex items-center gap-5 text-gray-500">
          <Search size={22} className="cursor-pointer hover:text-gray-900" />
          <div className="relative cursor-pointer hover:text-gray-900">
            <Bell size={22} />
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
          </div>
          <Settings size={22} className="cursor-pointer hover:text-gray-900" />
        </div>

        <div className="relative ml-2">
          <img 
            src="https://i.pravatar.cc/150?u=a042581f4e29026704d" 
            alt="User" 
            className="w-10 h-10 rounded-full object-cover border border-gray-100"
          />
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
        </div>
      </div>
    </nav>
  );
}