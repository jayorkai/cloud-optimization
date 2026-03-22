import { 
  TrendingUp, 
  AlertCircle, 
  ArrowDownRight, 
  Clock 
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AutomatedInsights() {
  return (
    <Card className="rounded-[20px] border-none bg-[#f8fafc] shadow-sm overflow-hidden">
      <CardContent className="p-8 space-y-6">
        
        {/* Header */}
        <div className="flex items-center gap-3">
          <TrendingUp className="text-[#257BF4]" size={24} />
          <h3 className="text-[22px] font-bold text-[#257BF4]">
            Automated Insights
          </h3>
        </div>

        <div className="space-y-4">
          {/* Anomaly Card */}
          <div className="p-5 border border-red-100 rounded-2xl bg-white">
            <div className="flex items-start gap-3">
              <AlertCircle className="text-[#ef4444] mt-0.5" size={18} />
              <div>
                <p className="text-[#ef4444] font-black text-[12px] uppercase tracking-wider mb-1">
                  Anomaly Detected
                </p>
                <p className="text-slate-900 font-bold text-[16px] mb-1">
                  EC2 cost +18% vs last week
                </p>
                <p className="text-slate-500 text-[14px] leading-relaxed">
                  Primarily driven by Auto-scaling events in us-east-1.
                </p>
              </div>
            </div>
          </div>

          {/* Cost Optimization Card */}
          <div className="p-5 border border-emerald-100 rounded-2xl bg-white">
            <div className="flex items-start gap-3">
              <ArrowDownRight className="text-[#10b981] mt-0.5" size={18} />
              <div>
                <p className="text-[#10b981] font-black text-[12px] uppercase tracking-wider mb-1">
                  Cost Optimization
                </p>
                <p className="text-slate-900 font-bold text-[16px] mb-1">
                  S3 Lifecycle policy active
                </p>
                <p className="text-slate-500 text-[14px] leading-relaxed">
                  Moving older objects to Glacier has saved £142.00 this month.
                </p>
              </div>
            </div>
          </div>

          {/* Trend Forecast Card */}
          <div className="p-5 border border-gray-100 rounded-2xl bg-white">
            <div className="flex items-start gap-3">
              <Clock className="text-slate-400 mt-0.5" size={18} />
              <div>
                <p className="text-slate-900 font-black text-[12px] uppercase tracking-wider mb-1">
                  Trend Forecast
                </p>
                <p className="text-slate-900 font-bold text-[16px] mb-1">
                  Month-end projection: £4,200
                </p>
                <p className="text-slate-500 text-[14px] leading-relaxed">
                  Current spending pattern suggests a 4% increase over April.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Button */}
        <Button 
          variant="outline" 
          className="w-full py-6 rounded-xl border-gray-200 text-slate-900 font-bold text-[15px] hover:bg-gray-50 bg-white"
        >
          View Saving Recommendations
        </Button>
      </CardContent>
    </Card>
  );
}