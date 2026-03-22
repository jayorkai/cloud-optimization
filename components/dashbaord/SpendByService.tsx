import { PieChart, Pie, Cell, ResponsiveContainer, Label } from "recharts";
import { Card, CardContent } from "@/components/ui/card";

const pieData = [
  { name: "Service A", value: 400, color: "#e76f51" }, // Coral/Orange
  { name: "Service B", value: 300, color: "#2a9d8f" }, // Teal
  { name: "Service C", value: 200, color: "#264653" }, // Dark Navy
  { name: "Service D", value: 150, color: "#e9c46a" }, // Yellow/Gold
];

export default function SpendByService() {
  return (
    <Card className="rounded-[20px] border-gray-100 shadow-sm">
      <CardContent className="p-8">
        <div className="mb-6">
          <h3 className="text-[18px] font-bold text-slate-900">Spend by Service</h3>
          <p className="text-gray-500 text-sm mt-1">Top 4 cost contributing services</p>
        </div>

        <div className="h-[300px] w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={75}
                outerRadius={105}
                paddingAngle={8}
                dataKey="value"
                stroke="none"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
                {/* Center Text Label */}
                <Label
  content={({ viewBox }) => {
    // Safety check: ensure viewBox exists before destructuring
    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
      const { cx, cy } = viewBox;
      return (
        <text x={cx} y={cy} textAnchor="middle" dominantBaseline="central">
          <tspan
            x={cx}
            y={cy - 5}
            className="fill-slate-900 text-[28px] font-bold"
          >
            £12.3k
          </tspan>
          <tspan
            x={cx}
            y={cy + 25}
            className="fill-gray-400 text-[12px] font-bold uppercase tracking-widest"
          >
            MTD Spend
          </tspan>
        </text>
      );
    }
    return null;
  }}
/>
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Custom Legend Dots */}
        <div className="flex justify-center gap-3 mt-4">
          {pieData.map((entry, index) => (
            <div
              key={index}
              className="w-3 h-3 rounded-[3px]"
              style={{ backgroundColor: entry.color }}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}