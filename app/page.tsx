"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const data = [
  { name: "Oct 1", value: 420 },
  { name: "Oct 5", value: 380 },
  { name: "Oct 10", value: 450 },
  { name: "Oct 15", value: 520 },
  { name: "Oct 20", value: 480 },
  { name: "Oct 25", value: 510 },
  { name: "Oct 30", value: 540 },
];

const pieData = [
  { name: "EC2", value: 5000 },
  { name: "RDS", value: 3000 },
  { name: "S3", value: 2300 },
  { name: "Other", value: 2000 },
];

export default function Dashboard() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Dashboard Overview</h1>

      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card><CardContent className="p-4">
          <p>Total Monthly Cost</p>
          <h2 className="text-xl font-bold">£12,345</h2>
        </CardContent></Card>

        <Card><CardContent className="p-4">
          <p>Forecasted Cost</p>
          <h2 className="text-xl font-bold">£15,200</h2>
        </CardContent></Card>

        <Card><CardContent className="p-4">
          <p>Estimated Savings</p>
          <h2 className="text-xl font-bold">£2,450</h2>
        </CardContent></Card>

        <Card><CardContent className="p-4">
          <p>Active Recs</p>
          <h2 className="text-xl font-bold">16</h2>
        </CardContent></Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Card><CardContent className="p-4">
          <h3 className="font-semibold mb-2">Cost Trends</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#2563eb" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent></Card>

        <Card><CardContent className="p-4">
          <h3 className="font-semibold mb-2">Spend by Service</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" outerRadius={80}>
                {pieData.map((entry, index) => (
                  <Cell key={index} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </CardContent></Card>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card><CardContent className="p-4">
          <h3 className="font-semibold mb-2">Top Cost Drivers</h3>
          <ul className="space-y-2">
            <li className="flex justify-between">
              <span>EC2</span>
              <span>£1,240</span>
            </li>
            <li className="flex justify-between">
              <span>RDS</span>
              <span>£845</span>
            </li>
            <li className="flex justify-between">
              <span>S3</span>
              <span>£420</span>
            </li>
          </ul>
        </CardContent></Card>

        <Card><CardContent className="p-4">
          <h3 className="font-semibold mb-2">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-2">
            <Button>Right-size Instances</Button>
            <Button>Reserved Instances</Button>
            <Button>S3 Lifecycle</Button>
            <Button>Cleanup</Button>
          </div>
        </CardContent></Card>
      </div>

      {/* Footer CTA */}
      <div className="mt-6">
        <Card><CardContent className="p-4 flex justify-between items-center">
          <div>
            <h3 className="font-semibold">Ready to save £2,450 this month?</h3>
            <p className="text-sm text-gray-500">Apply optimizations now</p>
          </div>
          <Button>Review Recommendations</Button>
        </CardContent></Card>
      </div>
    </div>
  );
}
