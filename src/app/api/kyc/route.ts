import { NextResponse } from "next/server";
import type { ApiResponse, KycItem } from "@/types/api";

const kycStore: KycItem[] = [
  {
    id: "KYC-01",
    documentType: "Aadhaar Card",
    documentNumber: "XXXX XXXX 8912",
    status: "Verified",
    verifiedDate: "10 Jan 2021",
    remarks: "UIDAI Verified Online",
  },
  {
    id: "KYC-02",
    documentType: "PAN Card",
    documentNumber: "ABCDE1234F",
    status: "Verified",
    verifiedDate: "15 Jun 2019",
    remarks: "Income Tax Dept Verified",
  },
  {
    id: "KYC-03",
    documentType: "Bank Account Details",
    documentNumber: "HDFC Bank ··· 9102",
    status: "Verified",
    verifiedDate: "18 Jun 2019",
    remarks: "Employer Approved",
  },
  {
    id: "KYC-04",
    documentType: "Passport",
    documentNumber: "Not Provided",
    status: "Not Linked",
  },
];

export async function GET() {
  const response: ApiResponse<KycItem[]> = {
    success: true,
    data: kycStore,
    timestamp: new Date().toISOString(),
  };
  return NextResponse.json(response);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const existing = kycStore.find((item) => item.documentType === body.documentType);
    if (existing) {
      existing.status = "Pending";
      existing.documentNumber = body.documentNumber || existing.documentNumber;
      existing.remarks = "Pending Employer Verification";
    } else {
      kycStore.push({
        id: `KYC-0${kycStore.length + 1}`,
        documentType: body.documentType,
        documentNumber: body.documentNumber,
        status: "Pending",
        remarks: "Submitted for verification",
      });
    }

    return NextResponse.json({
      success: true,
      data: kycStore,
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to update KYC" },
      { status: 400 }
    );
  }
}
