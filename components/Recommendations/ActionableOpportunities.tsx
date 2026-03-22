import { Download, ArrowUpDown, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import React from "react";
import RecommendationDetailDrawer from "./RecommendationDetailDrawer";

// 1. Define the shape of your recommendation object
interface Recommendation {
  title: string;
  sub: string;
  id: string;
  issue: string;
  cost: string;
  saving: string;
  priority: string;
}

export default function ActionableOpportunities() {
  const recommendations: Recommendation[] = [
    { title: "Downsize Over-provisioned EC2", sub: "EC2", id: "i-0a2b3c4d5e6f7g", issue: "CPU utilisation below 5% for 30 days", cost: "£450.00", saving: "£285.50", priority: "High" },
    { title: "Terminate Orphaned EBS Volume", sub: "EBS", id: "vol-0987654321fedc", issue: "Detached from any instance for 14 days", cost: "£85.20", saving: "£85.20", priority: "Medium" },
    { title: "Upgrade to Graviton Instances", sub: "EC2", id: "m5.large (24 instances)", issue: "Performance-equivalent 20% cheaper", cost: "£1240.00", saving: "£248.00", priority: "Medium" },
    { title: "Release Unused Elastic IP", sub: "VPC", id: "54.122.33.44", issue: "Unassociated EIP incurring hourly cost", cost: "£4.50", saving: "£4.50", priority: "Low" },
    { title: "Resize Underutilised RDS", sub: "RDS", id: "db-prod-main", issue: "Memory head-room > 60% consistently", cost: "£890.00", saving: "£420.00", priority: "High" },
  ];

  // 2. Add types to your state
  const [selectedItem, setSelectedItem] = React.useState<Recommendation | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);

  // 3. Add the type to the parameter 'item'
  const handleExecute = (item: Recommendation) => {
    setSelectedItem(item);
    setIsDrawerOpen(true);
  };

  return (
    <>
      <Card className="border border-gray-100 rounded-[16px] shadow-sm overflow-hidden">
        <CardContent className="p-0">
          {/* Table Header Section */}
          <div className="p-6 flex justify-between items-center">
            <div>
              <h3 className="text-[20px] font-bold text-slate-900">Actionable Opportunities</h3>
              <p className="text-[14px] text-slate-500">Review and execute cost-saving measures across your infrastructure.</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="rounded-xl border-gray-200 text-slate-700 font-bold gap-2">
                <Download size={16} /> Export CSV
              </Button>
              <Button variant="outline" className="rounded-xl border-gray-200 text-slate-700 font-bold gap-2">
                <ArrowUpDown size={16} /> Sort
              </Button>
            </div>
          </div>

          {/* Table */}
          <div className="w-full overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-y border-gray-50 text-[12px] font-bold text-slate-400 uppercase tracking-tight">
                  <th className="text-left px-6 py-4">Recommendation</th>
                  <th className="text-left px-6 py-4">Resource ID</th>
                  <th className="text-left px-6 py-4">Detected Issue</th>
                  <th className="text-left px-6 py-4">Current Cost</th>
                  <th className="text-left px-6 py-4 text-blue-600">Saving Potential</th>
                  <th className="text-left px-6 py-4">Priority</th>
                  <th className="text-right px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recommendations.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-5">
                      <p className="font-bold text-slate-900 text-[14px]">{item.title}</p>
                      <p className="text-[11px] font-bold text-slate-400 uppercase mt-0.5">{item.sub}</p>
                    </td>
                    <td className="px-6 py-5">
                      <span className="bg-[#f1f5f9] text-slate-600 px-3 py-1 rounded-lg text-[13px] font-mono border border-slate-100">
                        {item.id}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-[14px] text-slate-600 max-w-[200px]">
                      {item.issue}
                    </td>
                    <td className="px-6 py-5 font-bold text-slate-900 text-[14px]">
                      {item.cost}
                    </td>
                    <td className="px-6 py-5 font-bold text-blue-600 text-[14px] bg-blue-50/30">
                      {item.saving}
                    </td>
                    <td className="px-6 py-5">
                      <span className={`px-4 py-1.5 rounded-full text-[12px] font-bold border ${
                        item.priority === 'High' ? 'bg-red-50 text-red-500 border-red-100' :
                        item.priority === 'Medium' ? 'bg-gray-50 text-slate-600 border-gray-100' :
                        'bg-gray-50 text-slate-400 border-gray-50 opacity-60'
                      }`}>
                        {item.priority}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <Button 
                          onClick={() => handleExecute(item)} 
                          className="bg-[#417CF5] hover:bg-blue-700 text-white rounded-xl px-5 font-bold shadow-sm cursor-pointer transition-colors group-hover:opacity-100 "
                        >
                          Execute
                        </Button>
                        <ChevronRight size={20} className="text-slate-300 group-hover:text-slate-500 cursor-pointer" />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-50 text-center">
            <button className="text-blue-600 font-bold text-[14px] hover:underline">
              View All 44 Recommendations
            </button>
          </div>
        </CardContent>
      </Card>

      {/* 4. Place the drawer inside the fragment so it is part of the return */}
      <RecommendationDetailDrawer 
        open={isDrawerOpen} 
        setOpen={setIsDrawerOpen} 
        data={selectedItem} 
        
      />
    </>
  );
}