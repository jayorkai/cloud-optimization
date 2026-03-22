import { Cpu, Database, HardDrive, ArrowUpRight, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const drivers = [
  {
    name: "EC2",
    id: "i-09f3e...",
    description: "(Production Cluster)",
    cost: "£1,240.50",
    trend: "+12%",
    status: "high",
    icon: Cpu,
    iconColor: "text-blue-600 bg-blue-50",
  },
  {
    name: "RDS",
    id: "db-main-aurora-01",
    description: "",
    cost: "£845.20",
    trend: "+5%",
    status: "medium",
    icon: Database,
    iconColor: "text-blue-600 bg-blue-50",
  },
  {
    name: "S3",
    id: "media-assets-archive",
    description: "",
    cost: "£420.00",
    trend: "+22%",
    status: "high",
    icon: HardDrive,
    iconColor: "text-blue-600 bg-blue-50",
  },
];

export default function TopCostDrivers() {
  return (
    <Card className="rounded-[20px] border-gray-100 shadow-sm overflow-hidden">
      <CardContent className="p-8">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h3 className="text-[18px] font-bold text-slate-900">Top 3 Cost Drivers</h3>
            <p className="text-gray-500 text-sm mt-1">Largest individual resource spenders this week</p>
          </div>
          <button className="flex items-center gap-1.5 text-blue-600 text-sm font-semibold hover:underline">
            View Detailed Explorer <ExternalLink size={14} />
          </button>
        </div>

        {/* List */}
        <div className="space-y-6">
          {drivers.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {/* Icon Circle */}
                <div className={`p-3 rounded-full ${item.iconColor}`}>
                  <item.icon size={20} />
                </div>
                
                {/* Names */}
                <div className="flex flex-col">
                  <span className="font-bold text-slate-900">{item.name}</span>
                  <span className="text-sm text-gray-500 font-medium">
                    {item.id} <span className="text-gray-400 font-normal">{item.description}</span>
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-10">
                {/* Cost & Trend */}
                <div className="flex flex-col items-end">
                  <span className="font-bold text-slate-900">{item.cost}</span>
                  <span className="text-[12px] font-bold text-rose-500 flex items-center gap-0.5">
                    <ArrowUpRight size={12} /> {item.trend}
                  </span>
                </div>

                {/* Badge */}
                <span className={`px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-white min-w-[75px] text-center ${
                  item.status === 'high' ? 'bg-rose-500' : 'bg-blue-500'
                }`}>
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Action */}
        <button className="w-full mt-10 py-3.5 border border-gray-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-gray-50 transition-colors">
          Analyze Full Inventory
        </button>
      </CardContent>
    </Card>
  );
}