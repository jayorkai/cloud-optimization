import { 
  Zap, 
  AlertCircle, 
  Clock, 
  CheckCircle2, 
  TrendingUp 
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SavingsSummaryCard() {
  const stats = [
    { icon: <Zap size={18} fill="currentColor" />, bg: "bg-[#DEE9FF]", color: "text-[#257BF4]", value: "44", label: "TOTAL ACTIONS" },
    { icon: <AlertCircle size={18} />, bg: "bg-[#FFF1D6]", color: "text-[#D97706]", value: "12", label: "RIGHTSIZING" },
    { icon: <Clock size={18} />, bg: "bg-[#FBE5EF]", color: "text-[#DB2777]", value: "8", label: "IDLE ASSETS" },
    { icon: <CheckCircle2 size={18} />, bg: "bg-[#E4F8F0]", color: "text-[#16A34A]", value: "24", label: "COMMITMENTS" },
  ];

  return (
    <Card className="w-full bg-[#F3F8FF] border border-[#BFDBFE] rounded-[16px] shadow-none mb-8 overflow-hidden mt-4">
      <CardContent className="p-0">
        
        {/* Use this flex container on the inside for layout */}
        <div className="flex h-[140px] items-center justify-between">
          
          {/* LEFT SECTION: Total Savings */}
          <div className="flex-1 px-10 flex flex-col justify-center">
            <p className="text-[12px] font-semibold text-[#64748B] tracking-tight mb-1">
              TOTAL MONTHLY POTENTIAL SAVINGS
            </p>
            <div className="flex items-center gap-3">
              <h2 className="text-[38px] font-bold text-[#2563EB] tracking-tight">
                £3,450.25
              </h2>
              <div className="flex items-center gap-1 text-[#22C55E] font-bold text-[14px]">
                <TrendingUp size={16} />
                <span>+12.4% vs last month</span>
              </div>
            </div>
          </div>

          {/* VERTICAL DIVIDER */}
          <div className="h-2/3 w-[1px] bg-[#BFDBFE] opacity-50" />

          {/* MIDDLE SECTION: Stats Indicators */}
          <div className="flex-[1.5] flex items-center justify-around px-4">
            {stats.map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className={`w-[40px] h-[40px] rounded-full flex items-center justify-center mb-3 ${item.bg} ${item.color}`}>
                  {item.icon}
                </div>
                <div className="text-center">
                  <p className="text-[20px] font-bold text-slate-900 leading-none">{item.value}</p>
                  <p className="text-[11px] font-semibold text-[#64748B] mt-2 tracking-tight">{item.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT SECTION: Action Button */}
          <div className="flex-1 flex justify-end px-10">
            <Button className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-10 py-6 rounded-[10px] font-bold text-[15px] transition-all">
              Auto-Optimise All
            </Button>
          </div>
        </div>

      </CardContent>
    </Card>
  );
}