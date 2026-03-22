import { Info, ExternalLink, ChevronDown, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function OptimizationHeader() {
  return (
    <div className="w-full space-y-6">
      {/* Header Section */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-[28px] font-bold text-slate-900 mb-1">
            Optimization Recommendations
          </h1>
          <div className="flex items-center gap-2 text-slate-500">
            <Info size={16} />
            <p className="text-[15px]">
              Tailored efficiency gains identified for your Production AWS account based on last 30 days usage patterns.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Avatar Group */}
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <img
                key={i}
                className="w-8 h-8 rounded-full border-2 border-white object-cover"
                src={`https://i.pravatar.cc/150?u=${i + 20}`}
                alt="user"
              />
            ))}
            <div className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-white bg-slate-100 text-[10px] font-bold text-slate-600">
              +4
            </div>
          </div>
          
          <Button variant="outline" className="rounded-xl border-gray-200 font-bold text-slate-700 gap-2 px-5 py-5">
            <ExternalLink size={16} /> Share Report
          </Button>
        </div>
      </div>

      {/* Filter Bar Card */}
      <div className="bg-white border border-gray-100 rounded-[18px] p-4 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-[12px] font-black text-slate-400 uppercase tracking-widest ml-2">
            Severity:
          </span>
          
          <div className="flex gap-2">
            <span className="px-4 py-1.5 bg-red-50 text-red-500 border border-red-100 rounded-full text-[13px] font-bold">
              High (14)
            </span>
            <span className="px-4 py-1.5 bg-gray-50 text-slate-600 border border-gray-100 rounded-full text-[13px] font-bold">
              Medium (22)
            </span>
            <span className="px-4 py-1.5 bg-gray-50 text-slate-600 border border-gray-100 rounded-full text-[13px] font-bold">
              Low (08)
            </span>
          </div>

          {/* Vertical Divider */}
          <div className="h-8 w-[1px] bg-gray-100 mx-2" />

          {/* Custom Styled Selects */}
          <div className="flex gap-3">
            {["All Categories", "All Services", "All Regions"].map((label) => (
              <div key={label} className="relative group">
                <select className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-10 text-[14px] font-medium text-slate-700 outline-none hover:border-blue-400 transition-colors cursor-pointer">
                  <option>{label}</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
              </div>
            ))}
          </div>
        </div>

        <Button variant="outline" className="rounded-xl border-gray-200 font-bold text-slate-700 gap-2 px-5">
          <Filter size={16} /> Advanced Filters
        </Button>
      </div>
    </div>
  );
}