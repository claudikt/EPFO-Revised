import { NextResponse } from "next/server";
import type { ApiResponse, PfAccountData } from "@/types/api";

export async function GET() {
  const data: PfAccountData = {
    totalBalance: "₹12,84,620.00",
    accounts: [
      {
        id: "ACC-01",
        employer: "Tata Consultancy Services",
        memberId: "MH/BAN/45821",
        balance: "₹10,42,840.00",
        dateOfJoining: "10 Jun 2019",
        status: "Active / Contributing",
      },
      {
        id: "ACC-02",
        employer: "Infosys Limited",
        memberId: "KA/BLR/23890",
        balance: "₹2,41,780.00",
        dateOfJoining: "15 Jul 2016",
        status: "Transferred to TCS Account",
      },
    ],
    ledger: [
      {
        month: "July 2024",
        employerContrib: "₹9,000",
        employeeContrib: "₹9,000",
        totalContrib: "₹18,000",
      },
      {
        month: "June 2024",
        employerContrib: "₹9,000",
        employeeContrib: "₹9,000",
        totalContrib: "₹18,000",
      },
      {
        month: "May 2024",
        employerContrib: "₹9,000",
        employeeContrib: "₹9,000",
        totalContrib: "₹18,000",
      },
      {
        month: "April 2024",
        employerContrib: "₹8,500",
        employeeContrib: "₹8,500",
        totalContrib: "₹17,000",
      },
      {
        month: "March 2024",
        employerContrib: "₹8,500",
        employeeContrib: "₹8,500",
        totalContrib: "₹17,000",
      },
    ],
  };

  const response: ApiResponse<PfAccountData> = {
    success: true,
    data,
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(response);
}
