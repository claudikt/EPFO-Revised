from datetime import datetime
import random
from typing import List
from fastapi import APIRouter
from app.schemas import ApiResponse, ClaimCreate, ClaimItem

router = APIRouter(prefix="/api/claims", tags=["Claims"])

CLAIMS_STORE: List[ClaimItem] = [
    ClaimItem(
        id="CLM-90812",
        claimType="Illness / Medical Advance",
        formType="Form 31",
        amount="₹24,000",
        status="Approved",
        dateSubmitted="12 Jul 2024",
        dateProcessed="18 Jul 2024",
        utrNumber="EPFO9824001928",
    ),
    ClaimItem(
        id="CLM-88219",
        claimType="House Construction Advance",
        formType="Form 31",
        amount="₹1,50,000",
        status="Approved",
        dateSubmitted="04 Feb 2023",
        dateProcessed="11 Feb 2023",
        utrNumber="EPFO7732910492",
    ),
]


@router.get("", response_model=ApiResponse[List[ClaimItem]])
def get_claims():
    return ApiResponse[List[ClaimItem]](
        success=True,
        data=CLAIMS_STORE,
        timestamp=datetime.utcnow().isoformat(),
    )


@router.post("", response_model=ApiResponse[ClaimItem])
def submit_claim(payload: ClaimCreate):
    amount_str = f"₹{int(payload.amount):,}" if payload.amount.isdigit() else payload.amount

    new_claim = ClaimItem(
        id=f"CLM-{random.randint(10000, 99999)}",
        claimType=payload.claimType,
        formType=payload.formType or "Form 31",
        amount=amount_str,
        status="In Process",
        dateSubmitted=datetime.utcnow().strftime("%d %b %Y"),
    )

    CLAIMS_STORE.insert(0, new_claim)

    return ApiResponse[ClaimItem](
        success=True,
        data=new_claim,
        timestamp=datetime.utcnow().isoformat(),
    )
