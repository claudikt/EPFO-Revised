"use client";

import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Download,
  Fingerprint,
  IndianRupee,
  MoreHorizontal,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { activities } from "./data";
import type { View } from "./types";
import { Icon, StatCard } from "./ui";
function Readiness({ setActive }: { setActive?: (view: View) => void }) {
  const openProjection = () => {
    if (setActive) setActive("pension");
    else
      Array.from(document.querySelectorAll<HTMLButtonElement>(".nav-item"))
        .find((button) => button.textContent?.includes("Pension"))
        ?.click();
  };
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
        <div className="score-ring">
          <div>
            <strong>82</strong>
            <span>/100</span>
          </div>
        </div>
        <div className="readiness-copy">
          <div className="score-label">
            <span className="score-bullet" /> On track
          </div>
          <p>
            At your current contribution levels, your corpus may reach{" "}
            <strong>₹1.8 Cr</strong> by retirement.
          </p>
          <button className="text-link" onClick={openProjection}>
            See projection <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
      <div className="readiness-metrics">
        <div>
          <span>Current corpus</span>
          <strong>₹12,84,620</strong>
        </div>
        <div>
          <span>Target corpus</span>
          <strong>₹1,80,00,000</strong>
        </div>
        <div>
          <span>Retirement age</span>
          <strong>58 years</strong>
        </div>
      </div>
    </section>
  );
}

function ContributionChart() {
  const values = [38, 50, 44, 61, 57, 70, 66, 78, 73, 83, 77, 91];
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
        {values.map((v, i) => (
          <span
            className="chart-point"
            style={{ left: `${i * 9.1 + 1}%`, bottom: `${v / 1.15}%` }}
            key={i}
          />
        ))}
        <div className="chart-months">
          {[
            "Sep",
            "Oct",
            "Nov",
            "Dec",
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
          ].map((month) => (
            <span key={month}>{month}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Dashboard({ setActive }: { setActive: (view: View) => void }) {
  return (
    <>
      <div className="welcome-row">
        <div>
          <p className="greeting">
            Good morning, Pranav <span>✦</span>
          </p>
          <p className="muted">Here is your financial security overview.</p>
        </div>
        <div className="last-login">Last login: 08 Aug 2024, 09:41 AM</div>
      </div>
      <section className="hero-balance">
        <div className="hero-copy">
          <div className="balance-eyebrow">
            <span className="live-dot" /> Total PF balance{" "}
            <span className="verified">
              <Check size={12} /> Updated today
            </span>
          </div>
          <div className="balance-value">
            ₹12,84,620<span>.00</span>
          </div>
          <div className="balance-sub">
            Across 2 member accounts{" "}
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
        <StatCard
          label="Monthly growth"
          value="₹24,850"
          change="8.4% this month"
          accent="teal"
        />
        <StatCard
          label="Employer contribution"
          value="₹9,000"
          change="Received 02 Aug"
          accent="navy"
        />
        <StatCard
          label="Employee contribution"
          value="₹9,000"
          change="Auto-deposited"
          accent="gold"
        />
        <StatCard
          label="Pension balance"
          value="₹4,26,180"
          change="View pension"
          accent="coral"
        />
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
        <Readiness />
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
              ₹2,16,000 <small>+7% YoY</small>
            </strong>
          </div>
          <ContributionChart />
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
            <div className="timeline-item current">
              <div className="timeline-marker">
                <BriefcaseBusiness size={15} />
              </div>
              <div>
                <div className="timeline-top">
                  <strong>Tata Consultancy Services</strong>
                  <span className="current-tag">Current</span>
                </div>
                <p>Jun 2019 – Present · Member ID MH/BAN/45821</p>
                <small>Balance: ₹10,42,840</small>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker muted-marker">
                <BriefcaseBusiness size={15} />
              </div>
              <div>
                <strong>Infosys Limited</strong>
                <p>Jul 2016 – May 2019 · Member ID KA/BLR/23890</p>
                <small>Transferred in Jun 2019</small>
              </div>
            </div>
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
            {activities.map((activity) => (
              <div className="activity-item" key={activity.title}>
                <div className={`activity-icon ${activity.tone}`}>
                  <Icon icon={activity.icon} size={15} />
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
      <section className="insight">
        <div className="insight-icon">
          <Sparkles size={20} />
        </div>
        <div>
          <strong>A useful insight for you</strong>
          <p>
            Your employer contribution increased by 7% this month. Your savings
            are moving in the right direction.
          </p>
        </div>
        <button className="insight-close" aria-label="Dismiss insight">
          <X size={17} />
        </button>
      </section>
    </>
  );
}
