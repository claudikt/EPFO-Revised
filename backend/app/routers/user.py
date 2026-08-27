from datetime import datetime
from fastapi import APIRouter
from app.schemas import ApiResponse, UserProfile

router = APIRouter(prefix="/api/user", tags=["User Profile"])

MOCK_USER = UserProfile(
    id="USR-4821",
    name="Pranav Varshney",
    initials="PV",
    uan="100984924821",
    memberId="MH/BAN/45821",
    joiningDate="10 Jun 2019",
    email="pranav.varshney@example.com",
    phone="+91 98765 43210",
    bankAccount="HDFC Bank ··· 9102",
    aadhaarStatus="Verified",
    panStatus="Verified",
)


@router.get("", response_model=ApiResponse[UserProfile])
def get_user_profile():
    return ApiResponse[UserProfile](
        success=True,
        data=MOCK_USER,
        timestamp=datetime.utcnow().isoformat(),
    )


@router.put("", response_model=ApiResponse[UserProfile])
def update_user_profile(payload: UserProfile):
    global MOCK_USER
    MOCK_USER = payload
    return ApiResponse[UserProfile](
        success=True,
        data=MOCK_USER,
        timestamp=datetime.utcnow().isoformat(),
    )
