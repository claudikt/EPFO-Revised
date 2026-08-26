"use client";

import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Download,
  FileCheck2,
  Fingerprint,
  IndianRupee,
  MoreHorizontal,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { useDashboardData } from "@/hooks/useApiData";
import type { View } from "./types";
import { Icon, StatCard } from "./ui";
import { DashboardSkeleton } from "./Skeletons";

function Readiness({
  score = 82,
  maxScore = 100,
  statusLabel = "On track",
  projectedCorpus = "₹1.8 Cr",
  currentCorpus = "₹12,84,620",
  targetCorpus = "₹1,80,00,000",
  retirementAge = 58,
  setActive,
}: {
  score?: number;
  maxScore?: number;
  statusLabel?: string;
  projectedCorpus?: string;
  currentCorpus?: string;
  targetCorpus?: string;
  retirementAge?: number;
  setActive?: (view: View) => void;
}) {
  const openProjection = () => {
    if (setActive) setActive("pension");
  };

  const percentage = Math.round((score / maxScore) * 100);

  return (
    <section className="readiness panel">
      <div className="section-heading">
        <div>
          <div className="eyebrow">Plan for tomorrow</div>
          <h2>Retirement readiness</h2>
        </div>
        <button
          className="more-button"
          aria-label="More options"
          onClick={openProjection}
        >
          <MoreHorizontal size={19} />
        </button>
      </div>
      <div className="readiness-content">
        <div
          className="score-ring"
          style={{
            background: `conic-gradient(var(--teal) 0 ${percentage}%, #e4efed ${percentage}% 100%)`,
          }}
        >
          <div>
            <strong>{score}</strong>
            <span>/{maxScore}</span>
          </div>
        </div>
        <div className="readiness-copy">
          <div className="score-label">
            <span className="score-bullet" /> {statusLabel}
          </div>
          <p>
            At your current contribution levels, your corpus may reach{" "}
            <strong>{projectedCorpus}</strong> by retirement.
          </p>
          <button className="text-link" onClick={openProjection}>
            See projection <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
      <div className="readiness-metrics">
        <div>
          <span>Current corpus</span>
          <strong>{currentCorpus}</strong>
        </div>
        <div>
          <span>Target corpus</span>
          <strong>{targetCorpus}</strong>
        </div>
        <div>
          <span>Retirement age</span>
          <strong>{retirementAge} years</strong>
        </div>
      </div>
    </section>
  );
}

function ContributionChart({
  points = [],
}: {
  points?: { month: string; amount: number }[];
}) {
  const defaultPoints = [
    { month: "Sep", amount: 38 },
    { month: "Oct", amount: 50 },
    { month: "Nov", amount: 44 },
    { month: "Dec", amount: 61 },
    { month: "Jan", amount: 57 },
    { month: "Feb", amount: 70 },
    { month: "Mar", amount: 66 },
    { month: "Apr", amount: 78 },
    { month: "May", amount: 73 },
    { month: "Jun", amount: 83 },
    { month: "Jul", amount: 77 },
    { month: "Aug", amount: 91 },
  ];

  const chartPoints = points.length > 0 ? points : defaultPoints;

  return (
    <div className="chart-wrap">
      <div className="chart-y">
        <span>₹30k</span>
        <span>₹20k</span>
        <span>₹10k</span>
        <span>₹0</span>
      </div>
      <div className="chart">
        <div className="chart-grid">
          <i />
          <i />
          <i />
          <i />
        </div>
        <svg
          viewBox="0 0 600 180"
          preserveAspectRatio="none"
          role="img"
          aria-label="Contribution trend rising over twelve months"
        >
          <defs>
            <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0d8178" stopOpacity=".2" />
              <stop offset="1" stopColor="#0d8178" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 130 C40 125 54 110 100 115 S155 90 200 104 S250 72 300 80 S350 68 400 72 S450 47 500 52 S555 28 600 22 L600 180 L0 180 Z"
            fill="url(#area)"
          />
          <path
            d="M0 130 C40 125 54 110 100 115 S155 90 200 104 S250 72 300 80 S350 68 400 72 S450 47 500 52 S555 28 600 22"
            fill="none"
            stroke="#0d8178"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        {chartPoints.map((item, i) => (
          <span
            className="chart-point"
            style={{ left: `${i * 9.1 + 1}%`, bottom: `${item.amount / 1.15}%` }}
            key={item.month}
          />
        ))}
        <div className="chart-months">
          {chartPoints.map((item) => (
            <span key={item.month}>{item.month}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Dashboard({ setActive }: { setActive: (view: View) => void }) {
  const { data, loading, error, refetch } = useDashboardData();

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (error || !data) {
    return (
      <div className="panel" style={{ padding: "40px", textAlign: "center" }}>
        <h3>Unable to load dashboard data</h3>
        <p style={{ color: "var(--muted)", margin: "10px 0 20px" }}>
          {error || "An error occurred while communicating with the backend."}
        </p>
        <button
          className="text-link"
          style={{ display: "inline-flex", gap: "6px", alignItems: "center" }}
          onClick={() => refetch()}
        >
          <RefreshCw size={16} /> Try again
        </button>
      </div>
    );
  }

  const {
    user,
    totalBalance,
    lastUpdated,
    lastLogin,
    memberAccountsCount,
    stats,
    readiness,
    contributionsTrend,
    timeline,
    recentActivities,
    insight,
  } = data;

  const iconMap: Record<string, React.ElementType> = {
    FileCheck2,
    IndianRupee,
    BriefcaseBusiness,
    Fingerprint,
    Download,
  };

  return (
    <>
      <div className="welcome-row">
        <div>
          <p className="greeting">
            Good morning, {user.name.split(" ")[0]} <span>✦</span>
          </p>
          <p className="muted">Here is your financial security overview.</p>
        </div>
        <div className="last-login">Last login: {lastLogin}</div>
      </div>
      <section className="hero-balance">
        <div className="hero-copy">
          <div className="balance-eyebrow">
            <span className="live-dot" /> Total PF balance{" "}
            <span className="verified">
              <Check size={12} /> Updated {lastUpdated}
            </span>
          </div>
          <div className="balance-value">
            {totalBalance.split(".")[0]}
            <span>.{totalBalance.split(".")[1] || "00"}</span>
          </div>
          <div className="balance-sub">
            Across {memberAccountsCount} member accounts{" "}
            <button className="inline-link" onClick={() => setActive("pf")}>
              View account <ChevronRight size={14} />
            </button>
          </div>
        </div>
        <div className="balance-visual">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="balance-seal">
            <ShieldCheck size={29} />
            <span>
              Secure
              <br />
              savings
            </span>
          </div>
        </div>
      </section>
      <div className="stats-grid">
        {stats.map((stat) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            change={stat.change}
            accent={stat.accent}
          />
        ))}
      </div>
      <section className="section-block">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Make a move</div>
            <h2>Quick actions</h2>
          </div>
          <span className="keyboard-hint">Frequently used</span>
        </div>
        <div className="action-grid">
          <button onClick={() => setActive("claims")}>
            <span className="action-icon coral">
              <IndianRupee />
            </span>
            <span>
              <strong>Withdraw PF</strong>
              <small>Start a new claim</small>
            </span>
            <ArrowUpRight size={17} />
          </button>
          <button onClick={() => setActive("transfer")}>
            <span className="action-icon blue">
              <BriefcaseBusiness />
            </span>
            <span>
              <strong>Transfer account</strong>
              <small>Move after a job change</small>
            </span>
            <ArrowUpRight size={17} />
          </button>
          <button onClick={() => setActive("kyc")}>
            <span className="action-icon teal">
              <Fingerprint />
            </span>
            <span>
              <strong>Update KYC</strong>
              <small>1 item needs attention</small>
            </span>
            <ArrowUpRight size={17} />
          </button>
          <button onClick={() => setActive("documents")}>
            <span className="action-icon gold">
              <Download />
            </span>
            <span>
              <strong>Download passbook</strong>
              <small>Latest PDF available</small>
            </span>
            <ArrowUpRight size={17} />
          </button>
        </div>
      </section>
      <div className="dashboard-grid">
        <Readiness
          score={readiness.score}
          maxScore={readiness.maxScore}
          statusLabel={readiness.statusLabel}
          projectedCorpus={readiness.projectedCorpus}
          currentCorpus={readiness.currentCorpus}
          targetCorpus={readiness.targetCorpus}
          retirementAge={readiness.retirementAge}
          setActive={setActive}
        />
        <section className="panel contributions">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Your money, over time</div>
              <h2>Contribution health</h2>
            </div>
            <button className="select-button">
              Last 12 months <ChevronRight size={15} />
            </button>
          </div>
          <div className="chart-legend">
            <span>
              <i className="legend-teal" /> Total contributions
            </span>
            <strong>
              {contributionsTrend.totalYearly}{" "}
              <small>{contributionsTrend.yoyGrowth}</small>
            </strong>
          </div>
          <ContributionChart points={contributionsTrend.points} />
        </section>
      </div>
      <div className="bottom-grid">
        <section className="panel employment">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Your journey</div>
              <h2>Employment timeline</h2>
            </div>
            <button className="text-link" onClick={() => setActive("pf")}>
              View all <ChevronRight size={15} />
            </button>
          </div>
          <div className="timeline">
            {timeline.map((item) => (
              <div
                className={`timeline-item ${item.isCurrent ? "current" : ""}`}
                key={item.id}
              >
                <div
                  className={`timeline-marker ${
                    item.isCurrent ? "" : "muted-marker"
                  }`}
                >
                  <BriefcaseBusiness size={15} />
                </div>
                <div>
                  <div className="timeline-top">
                    <strong>{item.company}</strong>
                    {item.isCurrent && (
                      <span className="current-tag">Current</span>
                    )}
                  </div>
                  <p>
                    {item.period} · Member ID {item.memberId}
                  </p>
                  <small>
                    {item.isCurrent
                      ? `Balance: ${item.balance}`
                      : item.details || `Balance: ${item.balance}`}
                  </small>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="panel activity">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Stay informed</div>
              <h2>Recent activity</h2>
            </div>
            <button
              className="text-link"
              onClick={() => setActive("notifications")}
            >
              See all <ChevronRight size={15} />
            </button>
          </div>
          <div className="activity-list">
            {recentActivities.map((activity) => (
              <div className="activity-item" key={activity.id}>
                <div className={`activity-icon ${activity.tone}`}>
                  <Icon
                    icon={iconMap[activity.iconName] || FileCheck2}
                    size={15}
                  />
                </div>
                <div>
                  <strong>{activity.title}</strong>
                  <p>{activity.detail}</p>
                  <small>{activity.time}</small>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      {insight && (
        <section className="insight">
          <div className="insight-icon">
            <Sparkles size={20} />
          </div>
          <div>
            <strong>{insight.title}</strong>
            <p>{insight.message}</p>
          </div>
          <button className="insight-close" aria-label="Dismiss insight">
            <X size={17} />
          </button>
        </section>
      )}
    </>
  );
}
