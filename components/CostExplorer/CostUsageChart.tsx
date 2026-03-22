import {
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";
import { Card, CardContent } from "@/components/ui/card";

const data = [
  { date: "05/01", cost: 1200, usage: 4500 },
  { date: "05/05", cost: 1450, usage: 4800 },
  { date: "05/10", cost: 1100, usage: 4200 },
  { date: "05/15", cost: 1900, usage: 6200 },
  { date: "05/20", cost: 1600, usage: 5300 },
  { date: "05/25", cost: 1350, usage: 4800 },
  { date: "05/30", cost: 1550, usage: 5600 },
];

export default function CostUsageChart() {
  return (
    <Card className="rounded-[20px] border-gray-100 shadow-sm">
      <CardContent className="p-8">
        {/* Header with Triple Toggle */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h3 className="text-[18px] font-bold text-slate-900">Cost and Usage Over Time</h3>
            <p className="text-gray-500 text-sm mt-1">Visualising daily spending vs resource utilisation</p>
          </div>
          
          <div className="flex bg-[#f1f5f9] p-1 rounded-xl border border-gray-200">
            <button className="px-4 py-1.5 text-sm font-medium text-gray-500">Cost</button>
            <button className="px-4 py-1.5 text-sm font-medium text-gray-500">Usage</button>
            <button className="px-4 py-1.5 text-sm font-bold bg-white shadow-sm rounded-lg text-slate-900">Both</button>
          </div>
        </div>

        {/* Chart Container */}
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#f1f5f9" />
              
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 12 }}
                dy={15}
              />
              
              {/* Left Y-Axis (Cost) */}
              <YAxis 
                yAxisId="left"
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 12 }}
                tickFormatter={(val) => `£${val}`}
              />

              {/* Right Y-Axis (Usage) */}
              <YAxis 
                yAxisId="right"
                orientation="right"
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 12 }}
              />
              
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} 
              />
              
              <Legend 
                verticalAlign="bottom" 
                height={36} 
                iconType="circle"
                wrapperStyle={{ paddingTop: '30px', fontSize: '12px', fontWeight: 600 }}
              />

              {/* Area Fill for Cost */}
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="cost"
                fill="url(#blueGradient)"
                stroke="none"
              />

              {/* Blue Line for Cost */}
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="cost"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={false}
                name="Cost (£)"
              />

              {/* Green Line for Usage */}
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="usage"
                stroke="#22c55e"
                strokeWidth={2}
                dot={{ r: 4, fill: '#22c55e', strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 6 }}
                name="Usage (Units)"
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}