import { NextResponse } from "next/server";
import type { ApiResponse, DashboardData } from "@/types/api";

export async function GET() {
  const data: DashboardData = {
    user: {
      id: "USR-4821",
      name: "Pranav Varshney",
      initials: "PV",
      uan: "100984924821",
      memberId: "MH/BAN/45821",
      joiningDate: "10 Jun 2019",
      email: "pranav.varshney@example.com",
      phone: "+91 98765 43210",
      bankAccount: "HDFC Bank ··· 9102",
      aadhaarStatus: "Verified",
      panStatus: "Verified",
    },
    totalBalance: "₹12,84,620.00",
    lastUpdated: "Today",
    lastLogin: "08 Aug 2024, 09:41 AM",
    memberAccountsCount: 2,
    stats: [
      {
        label: "Monthly growth",
        value: "₹24,850",
        change: "8.4% this month",
        accent: "teal",
      },
      {
        label: "Employer contribution",
        value: "₹9,000",
        change: "Received 02 Aug",
        accent: "navy",
      },
      {
        label: "Employee contribution",
        value: "₹9,000",
        change: "Auto-deposited",
        accent: "gold",
      },
      {
        label: "Pension balance",
        value: "₹4,26,180",
        change: "View pension",
        accent: "coral",
      },
    ],
    readiness: {
      score: 82,
      maxScore: 100,
      statusLabel: "On track",
      projectedCorpus: "₹1.8 Cr",
      currentCorpus: "₹12,84,620",
      targetCorpus: "₹1,80,00,000",
      retirementAge: 58,
    },
    contributionsTrend: {
      totalYearly: "₹2,16,000",
      yoyGrowth: "+7% YoY",
      points: [
        { month: "Sep", amount: 38 },
        { month: "Oct", amount: 50 },
        { month: "Nov", amount: 44 },
        { month: "Dec", amount: 61 },
        { month: "Jan", amount: 57 },
        { month: "Feb", amount: 70 },
        { month: "Mar", amount: 66 },
        { month: "Apr", amount: 78 },
        { month: "May", amount: 73 },
        { month: "Jun", amount: 83 },
        { month: "Jul", amount: 77 },
        { month: "Aug", amount: 91 },
      ],
    },
    timeline: [
      {
        id: "TM-1",
        company: "Tata Consultancy Services",
        status: "Current",
        isCurrent: true,
        period: "Jun 2019 – Present",
        memberId: "MH/BAN/45821",
        balance: "₹10,42,840",
      },
      {
        id: "TM-2",
        company: "Infosys Limited",
        status: "Transferred",
        isCurrent: false,
        period: "Jul 2016 – May 2019",
        memberId: "KA/BLR/23890",
        balance: "₹2,41,780",
        details: "Transferred in Jun 2019",
      },
    ],
    recentActivities: [
      {
        id: "ACT-1",
        iconName: "FileCheck2",
        tone: "teal",
        title: "KYC verified",
        detail: "Aadhaar verification completed",
        time: "Today, 10:32 AM",
      },
      {
        id: "ACT-2",
        iconName: "IndianRupee",
        tone: "navy",
        title: "Contribution received",
        detail: "For July 2024 from Tata Consultancy Services",
        time: "02 Aug 2024",
      },
      {
        id: "ACT-3",
        iconName: "FileCheck2",
        tone: "green",
        title: "Claim approved",
        detail: "Advance claim · ₹24,000 credited",
        time: "18 Jul 2024",
      },
    ],
    insight: {
      title: "A useful insight for you",
      message:
        "Your employer contribution increased by 7% this month. Your savings are moving in the right direction.",
    },
  };

  const response: ApiResponse<DashboardData> = {
    success: true,
    data,
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(response);
}
