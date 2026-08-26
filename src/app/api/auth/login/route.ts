import { NextResponse } from "next/server";
import type { ApiResponse } from "@/types/api";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { uan, password, captcha, expectedCaptcha } = body;

    if (captcha && expectedCaptcha && captcha.toLowerCase() !== expectedCaptcha.toLowerCase()) {
      return NextResponse.json(
        { success: false, error: "Invalid Captcha code. Please try again." },
        { status: 400 }
      );
    }

    if (uan && uan.length < 10) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid 12-digit UAN number." },
        { status: 400 }
      );
    }

    if (password && password.length < 4) {
      return NextResponse.json(
        { success: false, error: "Password must be at least 4 characters long." },
        { status: 400 }
      );
    }

    const token = `epfo_session_${Math.random().toString(36).substring(2)}_${Date.now()}`;

    const response: ApiResponse<{ token: string; user: { name: string; uan: string } }> = {
      success: true,
      data: {
        token,
        user: {
          name: "Pranav Varshney",
          uan: uan || "100984924821",
        },
      },
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response);
  } catch {
    return NextResponse.json(
      { success: false, error: "Authentication server error. Please try again." },
      { status: 500 }
    );
  }
}
