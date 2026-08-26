import { NextResponse } from "next/server";
import type { ApiResponse, NotificationItem } from "@/types/api";

let notificationsStore: NotificationItem[] = [
  {
    id: "NOTIF-1",
    title: "July Contribution Deposited",
    detail: "Tata Consultancy Services credited ₹18,000 to your PF account.",
    time: "02 Aug 2024",
    read: false,
    type: "info",
  },
  {
    id: "NOTIF-2",
    title: "KYC Aadhaar Re-verified",
    detail: "Your Aadhaar link status was successfully validated.",
    time: "Today, 10:32 AM",
    read: false,
    type: "success",
  },
  {
    id: "NOTIF-3",
    title: "Annual Interest Credited",
    detail: "Interest for FY 2023-24 (8.25%) added to your account.",
    time: "15 Jun 2024",
    read: false,
    type: "info",
  },
];

export async function GET() {
  const unreadCount = notificationsStore.filter((n) => !n.read).length;
  return NextResponse.json({
    success: true,
    data: {
      items: notificationsStore,
      unreadCount,
    },
    timestamp: new Date().toISOString(),
  });
}

export async function POST(request: Request) {
  try {
    const { action } = await request.json();
    if (action === "markAllRead") {
      notificationsStore = notificationsStore.map((n) => ({ ...n, read: true }));
    }
    return NextResponse.json({
      success: true,
      data: {
        items: notificationsStore,
        unreadCount: notificationsStore.filter((n) => !n.read).length,
      },
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to update notifications" },
      { status: 400 }
    );
  }
}
