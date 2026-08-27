from typing import Generic, List, Optional, TypeVar
from pydantic import BaseModel, Field

T = TypeVar("T")


class ApiResponse(BaseModel, Generic[T]):
    success: bool = True
    data: Optional[T] = None
    error: Optional[str] = None
    timestamp: str


class LoginRequest(BaseModel):
    uan: str
    password: str
    captcha: Optional[str] = None
    expectedCaptcha: Optional[str] = None


class LoginResponseData(BaseModel):
    token: str
    user: dict


class UserProfile(BaseModel):
    id: str
    name: str
    initials: str
    uan: str
    memberId: str
    joiningDate: str
    email: str
    phone: str
    bankAccount: str
    aadhaarStatus: str
    panStatus: str


class StatMetric(BaseModel):
    label: str
    value: str
    change: str
    accent: str


class ReadinessData(BaseModel):
    score: int
    maxScore: int
    statusLabel: str
    projectedCorpus: str
    currentCorpus: str
    targetCorpus: str
    retirementAge: int


class ContributionPoint(BaseModel):
    month: str
    amount: float


class ContributionTrend(BaseModel):
    totalYearly: str
    yoyGrowth: str
    points: List[ContributionPoint]


class TimelineItem(BaseModel):
    id: str
    company: str
    status: str
    isCurrent: bool
    period: str
    memberId: str
    balance: str
    details: Optional[str] = None


class ActivityItem(BaseModel):
    id: str
    iconName: str
    tone: str
    title: str
    detail: str
    time: str


class InsightData(BaseModel):
    title: str
    message: str


class DashboardData(BaseModel):
    user: UserProfile
    totalBalance: str
    lastUpdated: str
    lastLogin: str
    memberAccountsCount: int
    stats: List[StatMetric]
    readiness: ReadinessData
    contributionsTrend: ContributionTrend
    timeline: List[TimelineItem]
    recentActivities: List[ActivityItem]
    insight: InsightData


class AccountItem(BaseModel):
    id: str
    employer: str
    memberId: str
    balance: str
    dateOfJoining: str
    status: str


class LedgerItem(BaseModel):
    month: str
    employerContrib: str
    employeeContrib: str
    totalContrib: str


class PfAccountData(BaseModel):
    totalBalance: str
    accounts: List[AccountItem]
    ledger: List[LedgerItem]


class ClaimItem(BaseModel):
    id: str
    claimType: str
    formType: str
    amount: str
    status: str
    dateSubmitted: str
    dateProcessed: Optional[str] = None
    utrNumber: Optional[str] = None


class ClaimCreate(BaseModel):
    claimType: str
    amount: str
    formType: Optional[str] = "Form 31"


class KycItem(BaseModel):
    id: str
    documentType: str
    documentNumber: str
    status: str
    verifiedDate: Optional[str] = None
    remarks: Optional[str] = None


class KycUpdate(BaseModel):
    documentType: str
    documentNumber: str


class NotificationItem(BaseModel):
    id: str
    title: str
    detail: str
    time: str
    read: bool
    type: str


class NotificationResponse(BaseModel):
    items: List[NotificationItem]
    unreadCount: int


class MarkReadRequest(BaseModel):
    action: str
