import { RefreshCcw, ShieldCheck, Layers, Zap, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const actions = [
  {
    title: "Right-size Instances",
    description: "8 instances underutilised",
    icon: RefreshCcw,
    bgColor: "bg-[#f0f7ff]", // Light Blue
    iconColor: "text-slate-900",
  },
  {
    title: "Reserved Instance Coverage",
    description: "Increase coverage to 90%",
    icon: ShieldCheck,
    bgColor: "bg-[#f2faf5]", // Light Green
    iconColor: "text-slate-900",
  },
  {
    title: "S3 Lifecycle Policy",
    description: "Move 1.2TB to Glacier",
    icon: Layers,
    bgColor: "bg-[#f8f5ff]", // Light Purple
    iconColor: "text-slate-900",
  },
  {
    title: "Idle Resource Cleanup",
    description: "14 unattached EBS volumes",
    icon: Zap,
    bgColor: "bg-[#fffaf0]", // Light Orange/Cream
    iconColor: "text-slate-900",
  },
];

export default function QuickActions() {
  return (
    <div className="w-full">
      {/* Header with Badge */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-[20px] font-bold text-slate-900">Quick Actions</h3>
        <span className="px-3 py-1 bg-[#eefaf3] text-[#22c55e] text-[11px] font-bold rounded-full border border-[#dcfce7] tracking-wider uppercase">
          Reccomended for you
        </span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {actions.map((action, index) => (
          <div 
            key={index}
            className={cn(
              "relative p-6 rounded-[20px] border border-transparent hover:border-gray-200 transition-all cursor-pointer group",
              action.bgColor
            )} style={{height:"200px"}}
          >
            {/* White Icon Box */}
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center mb-4">
              <action.icon size={22} className={action.iconColor} />
            </div>

            {/* Text Content */}
            <div className="flex flex-col gap-1">
              <h4 className="font-bold text-slate-900 text-[16px]">
                {action.title}
              </h4>
              <p className="text-gray-500 text-sm font-medium">
                {action.description}
              </p>
            </div>

            {/* Bottom Right Arrow */}
            <div className="absolute bottom-6 right-6 text-slate-400 group-hover:text-slate-900 transition-colors">
              <ArrowUpRight size={20} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}