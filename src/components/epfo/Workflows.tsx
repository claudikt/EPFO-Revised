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
  Loader2,
} from "lucide-react";
import {
  useClaimsData,
  useKycData,
  useNotificationsData,
  usePfData,
  useUserProfile,
} from "@/hooks/useApiData";
import type { View } from "./types";
import { Button, Icon } from "./ui";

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

  const { data: pfData, loading: pfLoading } = usePfData();
  const { data: userData, loading: userLoading } = useUserProfile();
  const { data: notifData, markAllRead } = useNotificationsData();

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
        <div className="page-icon teal-bg">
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
          <section className="hero-balance flex-column gap-12">
            <div className="eyebrow text-teal-light">Total portfolio balance</div>
            <div className="balance-value">
              {pfLoading ? "Loading..." : pfData?.totalBalance || "₹12,84,620.00"}
            </div>
            <p className="balance-sub">
              {pfData?.accounts?.length || 2} member accounts connected to your UAN
            </p>
          </section>
          <section className="panel detail-panel">
            <div className="section-heading">
              <div>
                <div className="eyebrow">Account summary</div>
                <h2>Member accounts</h2>
              </div>
            </div>
            {pfData?.accounts ? (
              pfData.accounts.map((acc) => (
                <div className="detail-row" key={acc.id}>
                  <span>
                    <strong>{acc.employer}</strong>
                    <br />
                    <small style={{ color: "var(--muted)" }}>
                      {acc.memberId} · Joined {acc.dateOfJoining}
                    </small>
                  </span>
                  <strong style={{ fontSize: "16px", color: "var(--navy)" }}>
                    {acc.balance}
                  </strong>
                </div>
              ))
            ) : (
              <div className="detail-row">
                <span>Current employer</span>
                <strong>Tata Consultancy Services</strong>
              </div>
            )}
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
          {pfData?.ledger ? (
            pfData.ledger.map((row) => (
              <div className="table-row" key={row.month}>
                <strong>{row.month}</strong>
                <span>{row.employerContrib}</span>
                <span>{row.employeeContrib}</span>
                <strong>{row.totalContrib}</strong>
              </div>
            ))
          ) : (
            <div className="table-row">
              <strong>July 2024</strong>
              <span>₹9,000</span>
              <span>₹9,000</span>
              <strong>₹18,000</strong>
            </div>
          )}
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
              onClick={async () => {
                await markAllRead();
                setUnreadCount(0);
                showMessage("All notifications marked as read.");
              }}
            >
              Mark all as read
            </Button>
          </div>
          {notifData?.items ? (
            notifData.items.map((item) => (
              <div className="notification-row" key={item.id}>
                <div className={`activity-icon ${item.read ? "navy" : "teal"}`}>
                  <Bell size={15} />
                </div>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.detail}</p>
                  <small>{item.time}</small>
                </div>
                <ChevronRight size={16} />
              </div>
            ))
          ) : (
            <div className="notification-row">
              <div className="activity-icon teal">
                <Bell size={15} />
              </div>
              <div>
                <strong>Your July contribution has arrived</strong>
                <p>₹18,000 received from Tata Consultancy Services</p>
                <small>Today</small>
              </div>
              <ChevronRight size={16} />
            </div>
          )}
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
            <div className="profile-large-avatar">
              {userData?.initials || "PV"}
            </div>
            <div>
              <strong>{userData?.name || "Pranav Varshney"}</strong>
              <p>
                UAN ending in {userData?.uan?.slice(-4) || "4821"} · Member since 2016
              </p>
            </div>
            <span className="status-line">
              <Check size={15} /> Identity verified
            </span>
          </div>
          <div className="detail-row">
            <span>Email Address</span>
            <strong>{userData?.email || "pranav.varshney@example.com"}</strong>
          </div>
          <div className="detail-row">
            <span>Registered mobile</span>
            <strong>{userData?.phone || "+91 98765 43210"}</strong>
          </div>
          <div className="detail-row">
            <span>Bank Account</span>
            <strong>{userData?.bankAccount || "HDFC Bank ··· 9102"}</strong>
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
  const { data: claims, loading, submitClaim } = useClaimsData();
  const [submitting, setSubmitting] = useState(false);
  const [amountInput, setAmountInput] = useState("50000");
  const [claimTypeSelect, setClaimTypeSelect] = useState("Partial Withdrawal / Illness");
  const [message, setMessage] = useState("");

  const steps = [
    "Eligibility check",
    "Amount calculator",
    "Document validation",
    "Review",
    "Submit",
  ];

  const handleSubmitNewClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const res = await submitClaim({
      claimType: claimTypeSelect,
      amount: amountInput,
      formType: "Form 31",
    });
    setSubmitting(false);
    if (res.success) {
      setMessage("New claim submitted successfully to backend!");
    }
  };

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
              Select your claim purpose and submit your request directly to the server.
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
        <form onSubmit={handleSubmitNewClaim} style={{ marginTop: "20px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
            <div>
              <label style={{ fontSize: "11px", color: "var(--muted)", display: "block", marginBottom: "6px" }}>
                Claim Type
              </label>
              <select
                value={claimTypeSelect}
                onChange={(e) => setClaimTypeSelect(e.target.value)}
                style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid var(--line)" }}
              >
                <option>Partial Withdrawal / Illness</option>
                <option>House Construction Advance</option>
                <option>Marriage / Education Advance</option>
                <option>Full PF Settlement (Form 19)</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: "11px", color: "var(--muted)", display: "block", marginBottom: "6px" }}>
                Requested Amount (₹)
              </label>
              <input
                type="number"
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid var(--line)" }}
              />
            </div>
          </div>
          <Button icon={submitting ? Loader2 : ChevronRight} disabled={submitting}>
            {submitting ? "Submitting to Backend..." : "Submit Claim Request"}
          </Button>
        </form>
        {message && (
          <div className="inline-message" style={{ marginTop: "16px" }}>
            <Check size={15} /> {message}
          </div>
        )}
      </section>
      <section className="panel claim-status">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Submitted Claims</div>
            <h2>Track claims</h2>
          </div>
          <span className="status-pill in-progress">
            {loading ? "Loading..." : `${claims?.length || 0} active`}
          </span>
        </div>
        {claims?.map((claim) => (
          <div className="claim-row" key={claim.id}>
            <div>
              <strong>{claim.claimType} · #{claim.id}</strong>
              <p>Submitted {claim.dateSubmitted} · {claim.amount}</p>
            </div>
            <div className="mini-progress">
              <span />
              <span />
              <span />
              <span />
            </div>
            <strong className="estimated">
              Status: {claim.status}
              <br />
              <b>{claim.dateProcessed ? `Done ${claim.dateProcessed}` : "In Progress"}</b>
            </strong>
            <ChevronRight size={18} />
          </div>
        ))}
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
  const { data: kycItems, updateKyc } = useKycData();
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState("");

  const handleUpdate = async (docType: string) => {
    setUpdating(true);
    const res = await updateKyc({
      documentType: docType,
      documentNumber: `UPD-${Math.floor(1000 + Math.random() * 9000)}`,
    });
    setUpdating(false);
    if (res.success) {
      setMessage(`Verification requested for ${docType}`);
    }
  };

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
            <p>Almost there. Verified items sync with backend servers.</p>
          </div>
          <div className="progress-circle">90%</div>
        </div>
        <div className="kyc-list">
          {kycItems?.map((item) => {
            const isDone = item.status === "Verified";
            return (
              <div className="kyc-row" key={item.id}>
                <div className={`kyc-check ${isDone ? "done" : "pending"}`}>
                  {isDone ? <Check size={16} /> : <Pencil size={14} />}
                </div>
                <div>
                  <strong>{item.documentType}</strong>
                  <div style={{ fontSize: "11px", color: "var(--muted)" }}>
                    {item.documentNumber}
                  </div>
                </div>
                <span className={isDone ? "verified-text" : "pending-text"}>
                  {item.status}
                </span>
                {!isDone && (
                  <Button
                    variant="secondary"
                    disabled={updating}
                    onClick={() => handleUpdate(item.documentType)}
                  >
                    {updating ? "Syncing..." : "Update"}
                  </Button>
                )}
                <ChevronRight size={16} />
              </div>
            );
          })}
        </div>
        {message && (
          <div className="inline-message" style={{ marginTop: "16px" }}>
            <Check size={15} /> {message}
          </div>
        )}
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
