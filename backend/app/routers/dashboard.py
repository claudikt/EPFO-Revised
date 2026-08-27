from datetime import datetime
from fastapi import APIRouter
from app.schemas import (
    ActivityItem,
    ApiResponse,
    ContributionPoint,
    ContributionTrend,
    DashboardData,
    InsightData,
    ReadinessData,
    StatMetric,
    TimelineItem,
    UserProfile,
)

router = APIRouter(prefix="/api/dashboard", tags=["Dashboard"])


@router.get("", response_model=ApiResponse[DashboardData])
def get_dashboard_data():
    user = UserProfile(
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

    stats = [
        StatMetric(
            label="Monthly growth",
            value="₹24,850",
            change="8.4% this month",
            accent="teal",
        ),
        StatMetric(
            label="Employer contribution",
            value="₹9,000",
            change="Received 02 Aug",
            accent="navy",
        ),
        StatMetric(
            label="Employee contribution",
            value="₹9,000",
            change="Auto-deposited",
            accent="gold",
        ),
        StatMetric(
            label="Pension balance",
            value="₹4,26,180",
            change="View pension",
            accent="coral",
        ),
    ]

    readiness = ReadinessData(
        score=82,
        maxScore=100,
        statusLabel="On track",
        projectedCorpus="₹1.8 Cr",
        currentCorpus="₹12,84,620",
        targetCorpus="₹1,80,00,000",
        retirementAge=58,
    )

    trend = ContributionTrend(
        totalYearly="₹2,16,000",
        yoyGrowth="+7% YoY",
        points=[
            ContributionPoint(month="Sep", amount=38),
            ContributionPoint(month="Oct", amount=50),
            ContributionPoint(month="Nov", amount=44),
            ContributionPoint(month="Dec", amount=61),
            ContributionPoint(month="Jan", amount=57),
            ContributionPoint(month="Feb", amount=70),
            ContributionPoint(month="Mar", amount=66),
            ContributionPoint(month="Apr", amount=78),
            ContributionPoint(month="May", amount=73),
            ContributionPoint(month="Jun", amount=83),
            ContributionPoint(month="Jul", amount=77),
            ContributionPoint(month="Aug", amount=91),
        ],
    )

    timeline = [
        TimelineItem(
            id="TM-1",
            company="Tata Consultancy Services",
            status="Current",
            isCurrent=True,
            period="Jun 2019 – Present",
            memberId="MH/BAN/45821",
            balance="₹10,42,840",
        ),
        TimelineItem(
            id="TM-2",
            company="Infosys Limited",
            status="Transferred",
            isCurrent=False,
            period="Jul 2016 – May 2019",
            memberId="KA/BLR/23890",
            balance="₹2,41,780",
            details="Transferred in Jun 2019",
        ),
    ]

    activities = [
        ActivityItem(
            id="ACT-1",
            iconName="FileCheck2",
            tone="teal",
            title="KYC verified",
            detail="Aadhaar verification completed via FastAPI",
            time="Today, 10:32 AM",
        ),
        ActivityItem(
            id="ACT-2",
            iconName="IndianRupee",
            tone="navy",
            title="Contribution received",
            detail="For July 2024 from Tata Consultancy Services",
            time="02 Aug 2024",
        ),
        ActivityItem(
            id="ACT-3",
            iconName="FileCheck2",
            tone="green",
            title="Claim approved",
            detail="Advance claim · ₹24,000 credited",
            time="18 Jul 2024",
        ),
    ]

    dashboard = DashboardData(
        user=user,
        totalBalance="₹12,84,620.00",
        lastUpdated="Today via FastAPI Backend",
        lastLogin="08 Aug 2024, 09:41 AM",
        memberAccountsCount=2,
        stats=stats,
        readiness=readiness,
        contributionsTrend=trend,
        timeline=timeline,
        recentActivities=activities,
        insight=InsightData(
            title="FastAPI Server Insight",
            message="Your employer contribution increased by 7% this month. Your savings are moving in the right direction.",
        ),
    )

    return ApiResponse[DashboardData](
        success=True,
        data=dashboard,
        timestamp=datetime.utcnow().isoformat(),
    )
