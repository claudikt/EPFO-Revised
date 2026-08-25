"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Bell,
  BookOpen,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  CircleHelp,
  CreditCard,
  Download,
  FileCheck2,
  FileText,
  Fingerprint,
  IndianRupee,
  Landmark,
  Pencil,
  Phone,
  Search,
  Target,
  Upload,
  UserRound,
  WalletCards,
  X,
} from "lucide-react";
import type { View } from "./types";
import { Button, Icon, StatCard } from "./ui";
export function WorkflowView({
  view,
  setActive,
  setUnreadCount,
}: {
  view: View;
  setActive: (view: View) => void;
  setUnreadCount: (count: number) => void;
}) {
  const configs: Record<
    string,
    { eyebrow: string; title: string; intro: string; icon: React.ElementType }
  > = {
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
      intro:
        "Manage the details that keep your account ready for every service.",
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
  const config = configs[view] || configs.pf;
  if (view === "claims") return <Claims />;
  if (view === "transfer") return <Transfer />;
  if (view === "kyc") return <Kyc />;
  if (view === "documents") return <Documents />;
  return (
    <DataView
      view={view}
      config={config}
      setActive={setActive}
      setUnreadCount={setUnreadCount}
    />
  );
}

function DataView({
  view,
  config,
  setActive,
  setUnreadCount,
}: {
  view: View;
  config: {
    eyebrow: string;
    title: string;
    intro: string;
    icon: React.ElementType;
  };
  setActive: (view: View) => void;
  setUnreadCount: (count: number) => void;
}) {
  const [message, setMessage] = useState("");
  const showMessage = (nextMessage: string) => setMessage(nextMessage);
  const accountRows = [
    { label: "Current employer", value: "Tata Consultancy Services" },
    { label: "Member ID", value: "MH/BAN/45821" },
    { label: "Date of joining", value: "10 Jun 2019" },
    { label: "Nomination", value: "Needs update" },
  ];
  const contributionRows = [
    {
      month: "July 2024",
      employer: "₹9,000",
      employee: "₹9,000",
      total: "₹18,000",
    },
    {
      month: "June 2024",
      employer: "₹9,000",
      employee: "₹9,000",
      total: "₹18,000",
    },
    {
      month: "May 2024",
      employer: "₹8,400",
      employee: "₹8,400",
      total: "₹16,800",
    },
  ];
  const notifications = [
    {
      title: "Your July contribution has arrived",
      detail: "₹18,000 received from Tata Consultancy Services",
      time: "Today",
    },
    {
      title: "Nomination details need your attention",
      detail: "Keep your nominee information up to date.",
      time: "Yesterday",
    },
    {
      title: "Claim approved",
      detail: "Advance claim #EPF24071892 was approved.",
      time: "18 Jul 2024",
    },
  ];
  const faqs = [
    "How do I update my bank account?",
    "When can I transfer my PF?",
    "How long does a claim take?",
  ];
  useEffect(() => {
    if (view !== "support") return;
    const input = document.querySelector<HTMLInputElement>(
      'input[aria-label="Search your question"]',
    );
    const rows = Array.from(
      document.querySelectorAll<HTMLButtonElement>(".faq-row"),
    );
    const filter = () =>
      rows.forEach((row) => {
        row.hidden = !row.textContent
          ?.toLowerCase()
          .includes(input?.value.toLowerCase() || "");
      });
    input?.addEventListener("input", filter);
    return () => input?.removeEventListener("input", filter);
  }, [view]);
  return (
    <>
      <div className="page-intro">
        <div className="page-icon">
          <Icon icon={config.icon} size={24} />
        </div>
        <div>
          <div className="eyebrow">{config.eyebrow}</div>
          <h2>{config.title}</h2>
          <p>{config.intro}</p>
        </div>
      </div>
      {view === "pf" && (
        <>
          <div className="stats-grid compact-stats">
            <StatCard
              label="Total balance"
              value="₹12,84,620"
              change="Updated today"
              accent="teal"
            />
            <StatCard
              label="Available to withdraw"
              value="₹4,26,180"
              change="Based on eligibility"
              accent="coral"
            />
          </div>
          <section className="panel detail-panel">
            <div className="section-heading">
              <div>
                <div className="eyebrow">Member account</div>
                <h2>Account details</h2>
              </div>
              <Button
                variant="secondary"
                icon={Download}
                onClick={() => showMessage("Passbook download is ready.")}
              >
                Download passbook
              </Button>
            </div>
            {accountRows.map((row) => (
              <div className="detail-row" key={row.label}>
                <span>{row.label}</span>
                <strong
                  className={row.label === "Nomination" ? "pending-text" : ""}
                >
                  {row.value}
                </strong>
                {row.label === "Nomination" && (
                  <Button variant="ghost" onClick={() => setActive("profile")}>
                    Update
                  </Button>
                )}
              </div>
            ))}
          </section>
        </>
      )}
      {view === "contributions" && (
        <section className="panel detail-panel">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Monthly deposits</div>
              <h2>Contribution history</h2>
            </div>
            <Button
              variant="secondary"
              icon={Download}
              onClick={() => showMessage("Contribution statement downloaded.")}
            >
              Download statement
            </Button>
          </div>
          <div className="table-head">
            <span>Period</span>
            <span>Employer</span>
            <span>Employee</span>
            <span>Total</span>
          </div>
          {contributionRows.map((row) => (
            <div className="table-row" key={row.month}>
              <strong>{row.month}</strong>
              <span>{row.employer}</span>
              <span>{row.employee}</span>
              <strong>{row.total}</strong>
            </div>
          ))}
        </section>
      )}
      {view === "support" && (
        <section className="support-layout">
          <div className="panel support-search">
            <div className="search-field">
              <Search size={18} />
              <input
                placeholder="Search your question"
                aria-label="Search your question"
              />
            </div>
            <div className="eyebrow">Popular questions</div>
            {faqs.map((faq) => (
              <button
                className="faq-row"
                key={faq}
                onClick={() => showMessage(`Opening answer: ${faq}`)}
              >
                <span>{faq}</span>
                <ChevronRight size={16} />
              </button>
            ))}
            <Button
              icon={Phone}
              onClick={() =>
                showMessage("A support request form is ready to open.")
              }
            >
              Talk to support
            </Button>
          </div>
          <div className="panel ticket-panel">
            <div className="eyebrow">Your requests</div>
            <h3>Support requests</h3>
            <div className="ticket">
              <span className="status-pill in-progress">In progress</span>
              <strong>Nomination update help</strong>
              <small>#SUP-10892 · Updated yesterday</small>
            </div>
            <div className="ticket">
              <span className="status-pill resolved">Resolved</span>
              <strong>Passbook not updated</strong>
              <small>#SUP-10781 · Closed 28 Jul 2024</small>
            </div>
          </div>
        </section>
      )}
      {view === "notifications" && (
        <section className="panel detail-panel">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Recent updates</div>
              <h2>Notifications</h2>
            </div>
            <Button
              variant="ghost"
              onClick={() => {
                setUnreadCount(0);
                showMessage("All notifications marked as read.");
              }}
            >
              Mark all as read
            </Button>
          </div>
          {notifications.map((item) => (
            <div className="notification-row" key={item.title}>
              <div className="activity-icon teal">
                <Bell size={15} />
              </div>
              <div>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
                <small>{item.time}</small>
              </div>
              <ChevronRight size={16} />
            </div>
          ))}
        </section>
      )}
      {view === "profile" && (
        <section className="panel detail-panel">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Personal details</div>
              <h2>Profile & security</h2>
            </div>
            <Button
              variant="secondary"
              icon={Pencil}
              onClick={() => showMessage("Edit mode enabled for your profile.")}
            >
              Edit profile
            </Button>
          </div>
          <div className="profile-banner">
            <div className="profile-large-avatar">PV</div>
            <div>
              <strong>Pranav Varshney</strong>
              <p>UAN ending in 4821 · Member since 2016</p>
            </div>
            <span className="status-line">
              <Check size={15} /> Identity verified
            </span>
          </div>
          <div className="detail-row">
            <span>Registered mobile</span>
            <strong>+91 98•••••721</strong>
          </div>
          <div className="detail-row">
            <span>Login security</span>
            <strong className="verified-text">Two-step verification on</strong>
          </div>
        </section>
      )}
      {view === "pension" && (
        <section className="panel pension-card">
          <div className="pension-number">
            <div>
              <div className="eyebrow">Estimated monthly pension</div>
              <h3>₹18,450</h3>
              <p>Based on 8 years of eligible service</p>
            </div>
            <div className="pension-icon">
              <Target size={25} />
            </div>
          </div>
          <div className="pension-rule">
            <span>Eligible for pension benefits in</span>
            <strong>3 years</strong>
          </div>
          <Button
            variant="secondary"
            onClick={() => showMessage("Pension projection opened.")}
          >
            View projection
          </Button>
        </section>
      )}
      {message && (
        <div className="inline-message" role="status">
          <Check size={15} /> {message}
          <button onClick={() => setMessage("")} aria-label="Dismiss message">
            <X size={14} />
          </button>
        </div>
      )}
    </>
  );
}

function Claims() {
  const steps = [
    "Eligibility check",
    "Amount calculator",
    "Document validation",
    "Review",
    "Submit",
  ];
  return (
    <>
      <div className="page-intro">
        <div className="page-icon coral-bg">
          <FileCheck2 size={24} />
        </div>
        <div>
          <div className="eyebrow">Money out</div>
          <h2>Claims & withdrawals</h2>
          <p>Apply, calculate and track your claim with confidence.</p>
        </div>
      </div>
      <section className="panel workflow">
        <div className="workflow-head">
          <div>
            <h3>Start a new claim</h3>
            <p>
              We will guide you through each step. It usually takes 5 minutes.
            </p>
          </div>
          <span className="help-badge">
            <CircleHelp size={15} /> Need help?
          </span>
        </div>
        <div className="stepper">
          {steps.map((step, i) => (
            <div className={`step ${i === 0 ? "step-active" : ""}`} key={step}>
              <span>{i + 1}</span>
              <strong>{step}</strong>
            </div>
          ))}
        </div>
        <div className="eligibility">
          <div className="success-icon">
            <Check size={20} />
          </div>
          <div>
            <strong>You are eligible to claim</strong>
            <p>Based on your current employment status and service history.</p>
          </div>
          <Button icon={ChevronRight}>Continue</Button>
        </div>
      </section>
      <section className="panel claim-status">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Already submitted</div>
            <h2>Track a claim</h2>
          </div>
          <span className="status-pill in-progress">In progress</span>
        </div>
        <div className="claim-row">
          <div>
            <strong>Advance claim · #EPF24071892</strong>
            <p>Submitted 18 Jul 2024 · ₹24,000</p>
          </div>
          <div className="mini-progress">
            <span />
            <span />
            <span />
            <span />
          </div>
          <strong className="estimated">
            Estimated completion
            <br />
            <b>12 Aug 2024</b>
          </strong>
          <ChevronRight size={18} />
        </div>
      </section>
    </>
  );
}

function Transfer() {
  return (
    <>
      <div className="page-intro">
        <div className="page-icon blue-bg">
          <BriefcaseBusiness size={24} />
        </div>
        <div>
          <div className="eyebrow">Job change</div>
          <h2>Transfer your PF</h2>
          <p>Carry your savings forward when you move to a new employer.</p>
        </div>
      </div>
      <section className="panel transfer-panel">
        <div className="workflow-head">
          <div>
            <h3>One account, wherever you work</h3>
            <p>We found a previous PF account that can be transferred.</p>
          </div>
          <span className="status-pill ready">Eligible to transfer</span>
        </div>
        <div className="transfer-path">
          <div className="transfer-card">
            <span>Previous employer</span>
            <strong>Infosys Limited</strong>
            <p>KA/BLR/23890</p>
            <b>₹2,41,780</b>
          </div>
          <div className="transfer-arrow">
            <ArrowUpRight size={20} />
          </div>
          <div className="transfer-card current-transfer">
            <span>Current employer</span>
            <strong>Tata Consultancy Services</strong>
            <p>MH/BAN/45821</p>
            <b>₹10,42,840</b>
          </div>
        </div>
        <Button icon={ArrowUpRight}>Initiate transfer</Button>
      </section>
    </>
  );
}

function Kyc() {
  const items: [string, string, boolean][] = [
    ["Aadhaar", "Verified", true],
    ["PAN", "Verified", true],
    ["Bank account", "Verified", true],
    ["Email address", "Verified", true],
    ["Address", "Action needed", false],
  ];
  return (
    <>
      <div className="page-intro">
        <div className="page-icon teal-bg">
          <Fingerprint size={24} />
        </div>
        <div>
          <div className="eyebrow">Keep it current</div>
          <h2>KYC center</h2>
          <p>
            Manage the details that keep your account ready for every service.
          </p>
        </div>
      </div>
      <section className="panel kyc-panel">
        <div className="kyc-score">
          <div>
            <div className="eyebrow">Your completion score</div>
            <h3>
              90<span>%</span>
            </h3>
            <p>Almost there. One detail needs your attention.</p>
          </div>
          <div className="progress-circle">90%</div>
        </div>
        <div className="kyc-list">
          {items.map(([name, status, done]) => (
            <div className="kyc-row" key={name}>
              <div className={`kyc-check ${done ? "done" : "pending"}`}>
                {done ? <Check size={16} /> : <Pencil size={14} />}
              </div>
              <strong>{name}</strong>
              <span className={done ? "verified-text" : "pending-text"}>
                {status}
              </span>
              {!done && <Button variant="secondary">Update</Button>}
              <ChevronRight size={16} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function Documents() {
  const [downloaded, setDownloaded] = useState("");
  const docs = [
    { name: "PF Passbook", desc: "Updated 02 Aug 2024", icon: BookOpen },
    { name: "UAN Card", desc: "Last downloaded 12 Jun 2024", icon: CreditCard },
    {
      name: "Claim statements",
      desc: "3 documents available",
      icon: FileCheck2,
    },
    {
      name: "Transfer history",
      desc: "1 completed transfer",
      icon: BriefcaseBusiness,
    },
  ];
  useEffect(() => {
    const input = document.querySelector<HTMLInputElement>(
      'input[aria-label="Search documents"]',
    );
    const cards = Array.from(
      document.querySelectorAll<HTMLElement>(".doc-card"),
    );
    const filter = () =>
      cards.forEach((card) => {
        card.hidden = !card.textContent
          ?.toLowerCase()
          .includes(input?.value.toLowerCase() || "");
      });
    input?.addEventListener("input", filter);
    return () => input?.removeEventListener("input", filter);
  }, []);
  return (
    <>
      <div className="page-intro">
        <div className="page-icon gold-bg">
          <FileText size={24} />
        </div>
        <div>
          <div className="eyebrow">Your records</div>
          <h2>Document hub</h2>
          <p>Find, preview and download your EPFO documents.</p>
        </div>
      </div>
      <div className="document-tools">
        <div className="search-field">
          <Search size={18} />
          <input placeholder="Search documents" aria-label="Search documents" />
        </div>
        <Button variant="secondary" icon={Upload}>
          Upload document
        </Button>
      </div>
      <div className="doc-grid">
        {docs.map((doc) => (
          <div className="panel doc-card" key={doc.name}>
            <div className="doc-icon">
              <Icon icon={doc.icon} />
            </div>
            <div>
              <h3>{doc.name}</h3>
              <p>{doc.desc}</p>
            </div>
            <button
              className="download-button"
              aria-label={`Download ${doc.name}`}
              onClick={() => setDownloaded(doc.name)}
            >
              <Download size={17} />
            </button>
          </div>
        ))}
      </div>
      {downloaded && (
        <div className="inline-message" role="status">
          <Check size={15} /> {downloaded} download is ready.
          <button
            onClick={() => setDownloaded("")}
            aria-label="Dismiss message"
          >
            <X size={14} />
          </button>
        </div>
      )}
    </>
  );
}
