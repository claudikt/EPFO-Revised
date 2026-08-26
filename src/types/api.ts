export interface UserProfile {
  id: string;
  name: string;
  initials: string;
  uan: string;
  memberId: string;
  joiningDate: string;
  email: string;
  phone: string;
  bankAccount: string;
  aadhaarStatus: string;
  panStatus: string;
}

export interface StatMetric {
  label: string;
  value: string;
  change: string;
  accent: "teal" | "navy" | "gold" | "coral";
}

export interface ReadinessData {
  score: number;
  maxScore: number;
  statusLabel: string;
  projectedCorpus: string;
  currentCorpus: string;
  targetCorpus: string;
  retirementAge: number;
}

export interface ContributionPoint {
  month: string;
  amount: number;
}

export interface TimelineItem {
  id: string;
  company: string;
  status: string;
  isCurrent: boolean;
  period: string;
  memberId: string;
  balance: string;
  details?: string;
}

export interface ActivityItem {
  id: string;
  iconName: "FileCheck2" | "IndianRupee" | "BriefcaseBusiness" | "Fingerprint" | "Download" | "Bell";
  tone: "teal" | "navy" | "green" | "gold" | "coral";
  title: string;
  detail: string;
  time: string;
}

export interface DashboardData {
  user: UserProfile;
  totalBalance: string;
  lastUpdated: string;
  lastLogin: string;
  memberAccountsCount: number;
  stats: StatMetric[];
  readiness: ReadinessData;
  contributionsTrend: {
    totalYearly: string;
    yoyGrowth: string;
    points: ContributionPoint[];
  };
  timeline: TimelineItem[];
  recentActivities: ActivityItem[];
  insight: {
    title: string;
    message: string;
  };
}

export interface PfAccountData {
  totalBalance: string;
  accounts: {
    id: string;
    employer: string;
    memberId: string;
    balance: string;
    dateOfJoining: string;
    status: string;
  }[];
  ledger: {
    month: string;
    employerContrib: string;
    employeeContrib: string;
    totalContrib: string;
  }[];
}

export interface ClaimItem {
  id: string;
  claimType: string;
  formType: string;
  amount: string;
  status: "Approved" | "Pending" | "In Process" | "Rejected";
  dateSubmitted: string;
  dateProcessed?: string;
  utrNumber?: string;
}

export interface TransferRequest {
  id: string;
  previousEmployer: string;
  previousMemberId: string;
  presentEmployer: string;
  presentMemberId: string;
  status: "Initiated" | "Attested by Employer" | "Completed" | "Pending";
  date: string;
}

export interface KycItem {
  id: string;
  documentType: string;
  documentNumber: string;
  status: "Verified" | "Pending" | "Not Linked";
  verifiedDate?: string;
  remarks?: string;
}

export interface DocumentItem {
  id: string;
  title: string;
  category: string;
  date: string;
  size: string;
  downloadUrl: string;
}

export interface PensionData {
  totalServiceYears: number;
  totalServiceMonths: number;
  eligiblePensionMonthly: string;
  pensionCorpus: string;
  scheme10CStatus: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  read: boolean;
  type: "info" | "success" | "warning";
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;
}
