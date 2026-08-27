from datetime import datetime
from typing import List
from fastapi import APIRouter
from app.schemas import ApiResponse, MarkReadRequest, NotificationItem, NotificationResponse

router = APIRouter(prefix="/api/notifications", tags=["Notifications"])

NOTIFICATIONS_STORE: List[NotificationItem] = [
    NotificationItem(
        id="NOTIF-1",
        title="July Contribution Deposited",
        detail="Tata Consultancy Services credited ₹18,000 to your PF account.",
        time="02 Aug 2024",
        read=False,
        type="info",
    ),
    NotificationItem(
        id="NOTIF-2",
        title="KYC Aadhaar Re-verified",
        detail="Your Aadhaar link status was successfully validated.",
        time="Today, 10:32 AM",
        read=False,
        type="success",
    ),
    NotificationItem(
        id="NOTIF-3",
        title="Annual Interest Credited",
        detail="Interest for FY 2023-24 (8.25%) added to your account.",
        time="15 Jun 2024",
        read=False,
        type="info",
    ),
]


@router.get("", response_model=ApiResponse[NotificationResponse])
def get_notifications():
    unread_count = len([n for n in NOTIFICATIONS_STORE if not n.read])
    return ApiResponse[NotificationResponse](
        success=True,
        data=NotificationResponse(items=NOTIFICATIONS_STORE, unreadCount=unread_count),
        timestamp=datetime.utcnow().isoformat(),
    )


@router.post("", response_model=ApiResponse[NotificationResponse])
def mark_notifications(payload: MarkReadRequest):
    if payload.action == "markAllRead":
        for item in NOTIFICATIONS_STORE:
            item.read = True

    unread_count = len([n for n in NOTIFICATIONS_STORE if not n.read])
    return ApiResponse[NotificationResponse](
        success=True,
        data=NotificationResponse(items=NOTIFICATIONS_STORE, unreadCount=unread_count),
        timestamp=datetime.utcnow().isoformat(),
    )
