from datetime import datetime
from fastapi import APIRouter
from app.schemas import AccountItem, ApiResponse, LedgerItem, PfAccountData

router = APIRouter(prefix="/api/pf", tags=["PF Accounts"])


@router.get("", response_model=ApiResponse[PfAccountData])
def get_pf_accounts():
    accounts = [
        AccountItem(
            id="ACC-01",
            employer="Tata Consultancy Services",
            memberId="MH/BAN/45821",
            balance="₹10,42,840.00",
            dateOfJoining="10 Jun 2019",
            status="Active / Contributing",
        ),
        AccountItem(
            id="ACC-02",
            employer="Infosys Limited",
            memberId="KA/BLR/23890",
            balance="₹2,41,780.00",
            dateOfJoining="15 Jul 2016",
            status="Transferred to TCS Account",
        ),
    ]

    ledger = [
        LedgerItem(
            month="July 2024",
            employerContrib="₹9,000",
            employeeContrib="₹9,000",
            totalContrib="₹18,000",
        ),
        LedgerItem(
            month="June 2024",
            employerContrib="₹9,000",
            employeeContrib="₹9,000",
            totalContrib="₹18,000",
        ),
        LedgerItem(
            month="May 2024",
            employerContrib="₹9,000",
            employeeContrib="₹9,000",
            totalContrib="₹18,000",
        ),
        LedgerItem(
            month="April 2024",
            employerContrib="₹8,500",
            employeeContrib="₹8,500",
            totalContrib="₹17,000",
        ),
        LedgerItem(
            month="March 2024",
            employerContrib="₹8,500",
            employeeContrib="₹8,500",
            totalContrib="₹17,000",
        ),
    ]

    return ApiResponse[PfAccountData](
        success=True,
        data=PfAccountData(
            totalBalance="₹12,84,620.00",
            accounts=accounts,
            ledger=ledger,
        ),
        timestamp=datetime.utcnow().isoformat(),
    )
