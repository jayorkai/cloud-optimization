import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function InsightBanner() {
  return (
    <div className="p-12">
      <Card className="bg-[#257BF4]/[0.05] border-[#257BF4]/20 rounded-[20px] shadow-none overflow-hidden">
        <CardContent className="p-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col gap-3">
            {/* Badge */}
            <div className="flex">
              <span className="bg-[#257BF4] text-white text-[10px] font-black px-2.5 py-1 rounded-full tracking-wider uppercase">
                New Insight
              </span>
            </div>
            
            {/* Text Content */}
            <div className="space-y-1">
              <h3 className="text-[22px] font-bold text-slate-900 tracking-tight">
                Ready to save £2,450 this month?
              </h3>
              <p className="text-[#64748b] text-[15px] leading-relaxed max-w-[600px]">
                Our optimization engine has identified 16 high-impact actions. 
                Applying them now could reduce your projected month-end bill 
                by up to 14% without affecting performance.
              </p>
            </div>
          </div>

          {/* Action Button */}
          <Button className="bg-[#257BF4] hover:bg-[#1e63c3] text-white px-8 py-6 rounded-xl font-bold text-[15px] shadow-[0_4px_14px_0_rgba(37,123,244,0.39)] flex items-center gap-2 group transition-all">
            Review All Recommendations
            <Zap size={18} className="fill-white group-hover:scale-110 transition-transform" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}