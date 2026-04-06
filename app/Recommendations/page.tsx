"use client";

import Navbar from "@/components/Navbar";
import OptimizationHeader from "@/components/Recommendations/OptimizationHeader";
import SavingsSummaryCard from "@/components/Recommendations/SavingsSummaryCard";
import ActionableOpportunities from "@/components/Recommendations/ActionableOpportunities";
import FooterInsights from "@/components/Recommendations/FooterInsights";
import Footer from "@/components/Footer";

export default function RecommendationsPage() {
  return (
    <div>
      <Navbar />

      <div className="p-6 bg-gray-50 min-h-screen">
        <OptimizationHeader />

        <SavingsSummaryCard />

        <ActionableOpportunities />

        <FooterInsights />
      </div>
      <Footer />
    </div>
  );
}
