import {
  Bell,
  BriefcaseBusiness,
  CircleHelp,
  FileCheck2,
  FileText,
  Fingerprint,
  IndianRupee,
  Landmark,
  LayoutDashboard,
  UserRound,
  WalletCards,
} from "lucide-react";
import type { Activity, RouteConfig, View } from "./types";

export const navGroups = [
  {
    label: "Overview",
    items: [{ id: "dashboard", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Your PF",
    items: [
      { id: "pf", label: "PF Account", icon: WalletCards },
      { id: "contributions", label: "Contributions", icon: IndianRupee },
      { id: "claims", label: "Claims & withdrawals", icon: FileCheck2 },
      {
        id: "transfer",
        label: "Job switch / transfer",
        icon: BriefcaseBusiness,
      },
    ],
  },
  {
    label: "Plan & manage",
    items: [
      { id: "pension", label: "Pension", icon: Landmark },
      { id: "documents", label: "Documents", icon: FileText },
      { id: "kyc", label: "KYC center", icon: Fingerprint },
    ],
  },
  {
    label: "Help",
    items: [
      { id: "support", label: "Support center", icon: CircleHelp },
      { id: "notifications", label: "Notifications", icon: Bell },
    ],
  },
];

export const activities: Activity[] = [
  {
    icon: FileCheck2,
    tone: "teal",
    title: "KYC verified",
    detail: "Aadhaar verification completed",
    time: "Today, 10:32 AM",
  },
  {
    icon: IndianRupee,
    tone: "navy",
    title: "Contribution received",
    detail: "For July 2024 from Tata Consultancy Services",
    time: "02 Aug 2024",
  },
  {
    icon: FileCheck2,
    tone: "green",
    title: "Claim approved",
    detail: "Advance claim · ₹24,000 credited",
    time: "18 Jul 2024",
  },
];

export const titles: Record<View, string> = {
  dashboard: "Dashboard",
  pf: "PF account",
  contributions: "Contributions",
  claims: "Claims & withdrawals",
  transfer: "Job switch / transfer",
  pension: "Pension",
  documents: "Documents",
  kyc: "KYC center",
  support: "Support center",
  notifications: "Notifications",
  profile: "Profile & security",
};

export const routeConfigs: Record<Exclude<View, "dashboard">, RouteConfig> = {
  pf: {
    eyebrow: "Your account",
    title: "PF account",
    intro: "Everything about your provident fund accounts, in one place.",
    icon: WalletCards,
  },
  contributions: {
    eyebrow: "Money in",
    title: "Contributions",
    intro: "Track every monthly contribution and employer deposit.",
    icon: IndianRupee,
  },
  claims: {
    eyebrow: "Money out",
    title: "Claims & withdrawals",
    intro: "Apply, calculate and track your claim with confidence.",
    icon: FileCheck2,
  },
  transfer: {
    eyebrow: "Job change",
    title: "Transfer your PF",
    intro: "Carry your savings forward when you move to a new employer.",
    icon: BriefcaseBusiness,
  },
  pension: {
    eyebrow: "Your future",
    title: "Pension",
    intro: "Understand your pension benefits and service history.",
    icon: Landmark,
  },
  documents: {
    eyebrow: "Your records",
    title: "Document hub",
    intro: "Find, preview and download your EPFO documents.",
    icon: FileText,
  },
  kyc: {
    eyebrow: "Keep it current",
    title: "KYC center",
    intro: "Manage the details that keep your account ready for every service.",
    icon: Fingerprint,
  },
  support: {
    eyebrow: "We are here to help",
    title: "Support center",
    intro: "Search for answers or connect with an EPFO support specialist.",
    icon: CircleHelp,
  },
  notifications: {
    eyebrow: "Your updates",
    title: "Notifications",
    intro: "Important account activity and reminders, all in one place.",
    icon: Bell,
  },
  profile: {
    eyebrow: "Your account",
    title: "Profile & security",
    intro: "Manage your personal information and secure your account.",
    icon: UserRound,
  },
};

export function viewFromHash(): View {
  const hash = window.location.hash.slice(1) as View;
  return hash in titles ? hash : "dashboard";
}
