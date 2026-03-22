import { Info, CheckCircle2, MoreHorizontal } from "lucide-react";

export default function FooterInsights() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-6 px-2 pb-8 pt-8" style={{backgroundColor:"#FFFFFF80"}}>
      
      {/* Auto-Scale Impact */}
      <div className="flex items-start gap-3">
        <Info size={18} className="text-slate-800 mt-0.5" strokeWidth={2} />
        <div className="space-y-1">
          <h4 className="text-[14px] font-bold text-slate-900 leading-tight">
            Auto-Scale Impact
          </h4>
          <p className="text-[13px] text-slate-500 leading-relaxed">
            Implementing recommended Auto-Scaling policies could reduce on-peak costs by an additional <span className="font-bold text-slate-700">£120/mo</span>.
          </p>
        </div>
      </div>

      {/* Recently Resolved */}
      <div className="flex items-start gap-3">
        <CheckCircle2 size={18} className="text-slate-800 mt-0.5" strokeWidth={2} />
        <div className="space-y-1">
          <h4 className="text-[14px] font-bold text-slate-900 leading-tight">
            Recently Resolved
          </h4>
          <p className="text-[13px] text-slate-500 leading-relaxed">
            You've saved <span className="font-bold text-slate-700">£1,240</span> this quarter by acting on 12 recommendations. Great work!
          </p>
        </div>
      </div>

      {/* Need Help? */}
      <div className="flex items-start gap-3">
        <div className="mt-1 flex gap-0.5">
          <div className="w-1 h-1 rounded-full bg-blue-600" />
          <div className="w-1 h-1 rounded-full bg-blue-600" />
          <div className="w-1 h-1 rounded-full bg-blue-600" />
        </div>
        <div className="space-y-1">
          <h4 className="text-[14px] font-bold text-slate-900 leading-tight">
            Need Help?
          </h4>
          <p className="text-[13px] text-slate-500 leading-relaxed">
            Unsure which action to take? Schedule a <span className="text-[#2563EB] font-bold cursor-pointer hover:underline">FinOps Consultation</span> with an expert.
          </p>
        </div>
      </div>

    </div>
  );
}