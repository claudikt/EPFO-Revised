from datetime import datetime
import time
from fastapi import APIRouter, HTTPException, status
from app.schemas import ApiResponse, LoginRequest, LoginResponseData

router = APIRouter(prefix="/api/auth", tags=["Auth"])


@router.post("/login", response_model=ApiResponse[LoginResponseData])
def login(payload: LoginRequest):
    if payload.captcha and payload.expectedCaptcha:
        if payload.captcha.lower() != payload.expectedCaptcha.lower():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid Captcha code. Please try again.",
            )

    if payload.uan and len(payload.uan) < 10:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Please enter a valid 12-digit UAN number.",
        )

    token = f"epfo_session_fastapi_{int(time.time())}"

    return ApiResponse[LoginResponseData](
        success=True,
        data=LoginResponseData(
            token=token,
            user={"name": "Pranav Varshney", "uan": payload.uan or "100984924821"},
        ),
        timestamp=datetime.utcnow().isoformat(),
    )
