"use client";

import { Card, CardContent, CardHeader, CardMetric, CardTitle, CardTrend } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Wallet, Calendar, Zap, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import CostTrendsChart from "@/components/dashbaord/CostTrendsChart";
import SpendByService from "@/components/dashbaord/SpendByService";
import TopCostDrivers from "@/components/dashbaord/TopCostDrivers";
import QuickActions from "@/components/dashbaord/QuickActions";
import InsightBanner from "@/components/dashbaord/InsightBanner";
import Footer from "@/components/Footer";

export default function Dashboard() {
  return (
    <>
    <Navbar/>
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Dashboard Overview</h1>

      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
        <CardHeader icon={Wallet} iconClassName="bg-blue-50 text-blue-600">
          <CardTitle>Total Monthly Cost</CardTitle>
        </CardHeader>
        <CardContent>
          <CardMetric>£12,345</CardMetric>
          <CardTrend trend="↗ +4.2%" label="vs last month" isPositive={false} />
        </CardContent>
      </Card>

        <Card>
        <CardHeader icon={Calendar}>
          <CardTitle>Forecasted Cost</CardTitle>
        </CardHeader>
        <CardContent>
          <CardMetric>£15,200</CardMetric>
          <CardTrend trend="↘ -1.5%" label="vs last month" isPositive={true} />
        </CardContent>
      </Card>

        <Card>
        <CardHeader icon={Zap} iconClassName="bg-green-50 text-green-600">
          <CardTitle>Estimated Savings</CardTitle>
        </CardHeader>
        <CardContent>
          <CardMetric>£2,450</CardMetric>
          <CardTrend trend="↗ +12%" label="vs last month" isPositive={true} />
        </CardContent>
      </Card>

       <Card>
        <CardHeader icon={Target}>
          <CardTitle>Active Recs</CardTitle>
        </CardHeader>
        <CardContent>
          <CardMetric>16</CardMetric>
          <div className="text-[13px] font-medium text-gray-400">
            <span className="text-slate-900">New: 3</span> VS LAST MONTH
          </div>
        </CardContent>
      </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      <CostTrendsChart/>

      <SpendByService/>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TopCostDrivers/>

        <QuickActions/>
      </div>
<InsightBanner/>
<Footer/>  
    </div>
    </>
  );
}
