"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Area } from "recharts";
import Navbar from "@/components/Navbar";
import CostExplorerChart from "@/components/CostExplorer/CostUsageChart";
import BreakdownTable from "@/components/CostExplorer/BreakdownTable";
import AutomatedInsights from "@/components/CostExplorer/AutomatedInsights";
import Footer from "@/components/Footer";

export default function CostExplorer() {
  return (
    <div>
      <Navbar />

     <div className="w-full bg-white">
  {/* Filter Bar */}
  <div className="px-8 py-3 border-b border-gray-100 flex items-center gap-4 text-[13px]">
    <div className="flex items-center gap-2 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
      </svg>
      Filters
    </div>
    
    <div className="h-4 w-[1px] bg-gray-200 mx-2" />

    <div className="flex flex-wrap gap-3">
      {[
        'Granularity: Daily',
        'Service: All',
        'Region: All',
        'Tag: Any'
      ].map((f, i) => (
        <div 
          key={i} 
          className="px-4 py-1.5 border border-gray-200 rounded-xl bg-white flex items-center gap-2 text-slate-700 font-medium hover:bg-gray-50 cursor-pointer transition-colors"
        >
          {f}
          <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      ))}
    </div>

    <button className="ml-auto px-4 py-1.5 text-slate-500 font-bold text-[12px] bg-gray-50 rounded-lg border border-gray-100 hover:bg-gray-100 uppercase tracking-tight">
      Clear All
    </button>
  </div>

  {/* Header Section */}
  <div className="p-8 bg-white flex justify-between items-start">
    <div className="space-y-1">
      <h1 className="text-[28px] font-bold text-slate-900 tracking-tight leading-none">
        Cost Explorer
      </h1>
      <p className="text-[#64748b] text-[15px] font-medium">
        Analyze historical trends and drill down into usage dimensions.
      </p>
    </div>

    <div className="flex gap-3">
      <button className="px-6 py-2.5 border border-gray-200 rounded-xl text-slate-700 font-bold text-[14px] hover:bg-gray-50 transition-all shadow-sm">
        Save View
      </button>
      <button className="px-6 py-2.5 bg-[#257BF4] text-white rounded-xl font-bold text-[14px] hover:bg-[#1e63c3] transition-all shadow-[0_4px_14px_0_rgba(37,123,244,0.3)]">
        Share Analysis
      </button>
    </div>
  </div>
</div>

        {/* Chart */}
        <CostExplorerChart />

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-4 mt-6 gap-6 p-6">
  {/* Table: Spans 3 out of 4 columns */}
  <div className="lg:col-span-3">
    <BreakdownTable />
  </div>

  {/* Insights: Spans the remaining 1 column */}
  <div className="lg:col-span-1 mb-4">
    <AutomatedInsights />
  </div>
</div>
<Footer/>
      </div>
    
  );
}
