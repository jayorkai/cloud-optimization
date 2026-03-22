import React from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { X, ChevronLeft, Monitor, Clock, Zap, Check } from "lucide-react";
import { AreaChart, Area, XAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

const chartData = [
  { day: 'Mon', value: 5 }, { day: 'Tue', value: 8 }, { day: 'Wed', value: 7 },
  { day: 'Thu', value: 12 }, { day: 'Fri', value: 10 }, { day: 'Sat', value: 6 }, { day: 'Sun', value: 4 }
];

export default function RecommendationDetailDrawer({ open, setOpen, data }: any) {
  if (!data) return null;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {/* 1. Flex col h-full ensures the drawer content fills the height and allows the footer to stay at the bottom */}
      <SheetContent className="sm:max-w-[560px] p-0 border-l border-slate-100 shadow-2xl flex flex-col h-full" style={{maxWidth:"40rem"}}>
        
        {/* Header */}
        <SheetHeader className="text-left shrink-0"> 
          <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-white sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <ChevronLeft size={20} />
              </button>
              <div>
                <SheetTitle className="text-[18px] font-bold text-slate-900 leading-tight">
                  Recommendation Detail
                </SheetTitle>
                <p className="text-[12px] font-bold text-slate-400 uppercase tracking-tighter mt-0.5">
                  REC-ID: OPT-2024-0892
                </p>
              </div>
            </div>
            <SheetClose className="text-slate-400 hover:text-slate-900 transition-colors">
              <X size={20} />
            </SheetClose>
          </div>
        </SheetHeader>

        {/* 2. Content area - Changed to flex-1 with overflow-y-auto to fix the scroll height */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          
          {/* Resource Title Card */}
          <div className="flex items-start justify-between">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
                <Monitor size={24} strokeWidth={2.5} />
              </div>
              <div>
                <h4 className="text-[20px] font-black text-slate-900 tracking-tight">{data.id}</h4>
                <p className="text-[14px] font-bold text-slate-500 mt-0.5">EC2 Instance • t3.xlarge</p>
              </div>
            </div>
            <span className="bg-[#EF4444] text-white px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider">
              High Priority
            </span>
          </div>

          {/* Region & Environment */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">REGION</p>
              <p className="text-[14px] font-bold text-slate-900">eu-west-1 (Ireland)</p>
            </div>
            <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">ENVIRONMENT</p>
              <p className="text-[14px] font-bold text-slate-900">Production-Web-Tier</p>
            </div>
          </div>

          {/* Utilisation Chart */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div className="flex items-center gap-2 text-slate-900">
                <Clock size={18} className="text-blue-600" />
                <span className="font-bold text-[15px]">Utilisation Over Time (7 Days)</span>
              </div>
              <span className="text-[11px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded">CPU Avg: <span className="text-slate-900">3.4%</span></span>
            </div>
            <div className="h-[180px] w-full border-b border-slate-100 pb-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#94a3b8'}} dy={10} />
                  <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} fill="transparent" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[12px] text-slate-500 italic leading-relaxed font-medium">
              * Consistent low CPU utilization detected over the last 168 hours. The current instance size is significantly larger than workload requirements.
            </p>
          </div>

          {/* Financial Impact */}
          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-2 text-slate-900">
              <Zap size={18} className="text-[#10B981]" fill="currentColor" />
              <span className="font-bold text-[15px]">Financial Impact</span>
            </div>
            <div className="bg-slate-50/30 p-6 rounded-2xl border border-slate-100 relative overflow-hidden">
               <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2">MONTHLY IMPACT</p>
               <h3 className="text-[32px] font-black text-[#10B981] leading-none">-{data.saving || "£330.00"}</h3>
               <span className="absolute right-6 bottom-6 text-[12px] font-bold text-slate-400">73% Savings</span>
            </div>
          </div>
        </div>

        {/* 4. Footer - Changed to shrink-0 so it occupies constant space at the bottom */}
        <div className="shrink-0 p-6 bg-white border-t border-slate-100 flex gap-3">
          <Button className="flex-1 bg-[#2D7FF9] hover:bg-blue-700 text-white font-bold h-12 rounded-xl gap-2 shadow-lg shadow-blue-100">
            <Check size={18} /> Apply Recommendation
          </Button>
          <Button variant="outline" className="flex-initial px-8 h-12 rounded-xl font-bold text-slate-600 border-slate-200 cursor-pointer" onClick={() => setOpen(false)}>
            Dismiss
          </Button>
        </div>

      </SheetContent>
    </Sheet>
  );
}