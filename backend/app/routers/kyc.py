from datetime import datetime
from typing import List
from fastapi import APIRouter
from app.schemas import ApiResponse, KycItem, KycUpdate

router = APIRouter(prefix="/api/kyc", tags=["KYC Center"])

KYC_STORE: List[KycItem] = [
    KycItem(
        id="KYC-01",
        documentType="Aadhaar Card",
        documentNumber="XXXX XXXX 8912",
        status="Verified",
        verifiedDate="10 Jan 2021",
        remarks="UIDAI Verified Online",
    ),
    KycItem(
        id="KYC-02",
        documentType="PAN Card",
        documentNumber="ABCDE1234F",
        status="Verified",
        verifiedDate="15 Jun 2019",
        remarks="Income Tax Dept Verified",
    ),
    KycItem(
        id="KYC-03",
        documentType="Bank Account Details",
        documentNumber="HDFC Bank ··· 9102",
        status="Verified",
        verifiedDate="18 Jun 2019",
        remarks="Employer Approved",
    ),
    KycItem(
        id="KYC-04",
        documentType="Passport",
        documentNumber="Not Provided",
        status="Not Linked",
    ),
]


@router.get("", response_model=ApiResponse[List[KycItem]])
def get_kyc_items():
    return ApiResponse[List[KycItem]](
        success=True,
        data=KYC_STORE,
        timestamp=datetime.utcnow().isoformat(),
    )


@router.post("", response_model=ApiResponse[List[KycItem]])
def update_kyc_item(payload: KycUpdate):
    for item in KYC_STORE:
        if item.documentType.lower() == payload.documentType.lower():
            item.status = "Pending"
            item.documentNumber = payload.documentNumber
            item.remarks = "Pending Employer Verification"
            break
    else:
        KYC_STORE.append(
            KycItem(
                id=f"KYC-0{len(KYC_STORE) + 1}",
                documentType=payload.documentType,
                documentNumber=payload.documentNumber,
                status="Pending",
                remarks="Submitted for verification",
            )
        )

    return ApiResponse[List[KycItem]](
        success=True,
        data=KYC_STORE,
        timestamp=datetime.utcnow().isoformat(),
    )
