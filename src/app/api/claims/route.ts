import { NextResponse } from "next/server";
import type { ApiResponse, ClaimItem } from "@/types/api";

const claimsStore: ClaimItem[] = [
  {
    id: "CLM-90812",
    claimType: "Illness / Medical Advance",
    formType: "Form 31",
    amount: "₹24,000",
    status: "Approved",
    dateSubmitted: "12 Jul 2024",
    dateProcessed: "18 Jul 2024",
    utrNumber: "EPFO9824001928",
  },
  {
    id: "CLM-88219",
    claimType: "House Construction Advance",
    formType: "Form 31",
    amount: "₹1,50,000",
    status: "Approved",
    dateSubmitted: "04 Feb 2023",
    dateProcessed: "11 Feb 2023",
    utrNumber: "EPFO7732910492",
  },
];

export async function GET() {
  const response: ApiResponse<ClaimItem[]> = {
    success: true,
    data: claimsStore,
    timestamp: new Date().toISOString(),
  };
  return NextResponse.json(response);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newClaim: ClaimItem = {
      id: `CLM-${Math.floor(10000 + Math.random() * 90000)}`,
      claimType: body.claimType || "Partial Withdrawal",
      formType: body.formType || "Form 31",
      amount: body.amount ? `₹${Number(body.amount).toLocaleString("en-IN")}` : "₹50,000",
      status: "In Process",
      dateSubmitted: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };

    claimsStore.unshift(newClaim);

    return NextResponse.json({
      success: true,
      data: newClaim,
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to submit claim request" },
      { status: 400 }
    );
  }
}
