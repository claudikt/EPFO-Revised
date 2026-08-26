import { NextResponse } from "next/server";
import type { ApiResponse, UserProfile } from "@/types/api";

const mockUser: UserProfile = {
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
};

export async function GET() {
  const response: ApiResponse<UserProfile> = {
    success: true,
    data: mockUser,
    timestamp: new Date().toISOString(),
  };
  return NextResponse.json(response);
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    Object.assign(mockUser, body);
    return NextResponse.json({
      success: true,
      data: mockUser,
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid payload" },
      { status: 400 }
    );
  }
}
