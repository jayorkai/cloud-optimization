import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { Card, CardContent } from "@/components/ui/card";

const data = [
  { name: "Oct 01", value: 420 },
  { name: "Oct 05", value: 380 },
  { name: "Oct 10", value: 460 },
  { name: "Oct 15", value: 520 },
  { name: "Oct 20", value: 490 },
  { name: "Oct 25", value: 530 },
  { name: "Oct 30", value: 550 },
];

export default function CostTrendsChart() {
  return (
    <Card className="rounded-[20px] border-gray-100 shadow-sm">
      <CardContent className="p-8">
        {/* Header with Toggle */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h3 className="text-[18px] font-bold text-slate-900">Cost Trends Over Time</h3>
            <p className="text-gray-500 text-sm mt-1">Daily spending vs forecast for current billing period</p>
          </div>
          
          <div className="flex bg-gray-50 p-1 rounded-xl border border-gray-100">
            <button className="px-4 py-1.5 text-sm font-semibold bg-white shadow-sm rounded-lg text-slate-900">
              Daily
            </button>
            <button className="px-4 py-1.5 text-sm font-medium text-gray-500 hover:text-slate-900">
              Monthly
            </button>
          </div>
        </div>

        {/* Chart */}
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              
              <CartesianGrid 
                vertical={false} 
                strokeDasharray="3 3" 
                stroke="#f1f5f9" 
              />
              
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 12 }}
                dy={15}
              />
              
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 12 }}
                tickFormatter={(value) => `£${value}`}
              />
              
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '12px', 
                  border: 'none', 
                  boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' 
                }} 
              />
              
              <Area
                type="monotone"
                dataKey="value"
                stroke="#3b82f6"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorValue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}