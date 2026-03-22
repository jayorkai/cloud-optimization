import { 
  Download, 
  Columns3, 
  Server, 
  Database, 
  Globe, 
  Zap, 
  Cloud 
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const tableData = [
  {
    date: "2024-05-28",
    service: "Amazon EC2",
    icon: Server,
    iconColor: "text-blue-500",
    cost: "£452.20",
    usage: "12,402 Hrs",
    region: "us-east-1",
    tag: "Project:Alpha",
    tagColor: "bg-blue-50 text-blue-600 border-blue-100",
  },
  {
    date: "2024-05-28",
    service: "Amazon RDS",
    icon: Database,
    iconColor: "text-blue-400",
    cost: "£210.15",
    usage: "744 Hrs",
    region: "eu-west-1",
    tag: "Env:Prod",
    tagColor: "bg-blue-50 text-blue-600 border-blue-100",
  },
  {
    date: "2024-05-27",
    service: "Amazon S3",
    icon: Globe,
    iconColor: "text-slate-400",
    cost: "£89.50",
    usage: "4.2 TB",
    region: "us-west-2",
    tag: "Dept:Fin",
    tagColor: "bg-blue-50 text-blue-600 border-blue-100",
  },
  {
    date: "2024-05-27",
    service: "Lambda",
    icon: Zap,
    iconColor: "text-orange-400",
    cost: "£12.45",
    usage: "1.2M Req",
    region: "ap-south-1",
    tag: "Team:Ops",
    tagColor: "bg-blue-50 text-blue-600 border-blue-100",
  },
  {
    date: "2024-05-26",
    service: "CloudFront",
    icon: Cloud,
    iconColor: "text-slate-400",
    cost: "£156.00",
    usage: "850 GB",
    region: "Global",
    tag: "App:Web",
    tagColor: "bg-blue-50 text-blue-600 border-blue-100",
  },
];

export default function BreakdownTable() {
  return (
    <Card className="rounded-[20px] border-gray-100 shadow-sm overflow-hidden p-4">
      <CardContent className="p-8">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-[18px] font-bold text-slate-900">
            Breakdown by Date & Service
          </h3>
          <div className="flex gap-3">
            <Button variant="outline" className="rounded-xl border-gray-200 font-bold text-slate-700 gap-2">
              <Download size={16} /> Export CSV
            </Button>
            <Button variant="outline" className="rounded-xl border-gray-200 font-bold text-slate-700 gap-2">
              <Columns3 size={16} /> Columns
            </Button>
          </div>
        </div>

        {/* Table Section */}
        <div className="w-full overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-gray-500 text-[14px] font-medium">
                <th className="text-left pb-6 font-medium">Date</th>
                <th className="text-left pb-6 font-medium">Service</th>
                <th className="text-left pb-6 font-medium">Cost (£)</th>
                <th className="text-left pb-6 font-medium">Usage</th>
                <th className="text-left pb-6 font-medium">Region</th>
                <th className="text-left pb-6 font-medium">Primary Tag</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {tableData.map((row, index) => (
                <tr key={index} className="group hover:bg-gray-50/50 transition-colors">
                  <td className="py-5 text-[14px] text-slate-600 font-medium">
                    {row.date}
                  </td>
                  <td className="py-5">
                    <div className="flex items-center gap-3">
                      <row.icon size={18} className={row.iconColor} />
                      <span className="text-[14px] font-bold text-slate-900">
                        {row.service}
                      </span>
                    </div>
                  </td>
                  <td className="py-5 text-[14px] font-black text-slate-900">
                    {row.cost}
                  </td>
                  <td className="py-5 text-[14px] text-slate-600 font-medium">
                    {row.usage}
                  </td>
                  <td className="py-5 text-[14px] text-slate-600 font-medium">
                    {row.region}
                  </td>
                  <td className="py-5">
                    <span className={`px-4 py-1 rounded-full text-[12px] font-bold border ${row.tagColor}`}>
                      {row.tag}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}