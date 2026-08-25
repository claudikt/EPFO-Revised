"use client";

import {
  Check,
  ChevronRight,
  CircleHelp,
  Globe2,
  LockKeyhole,
  Phone,
} from "lucide-react";
import type { View } from "./types";

export function Footer({ onNavigate }: { onNavigate: (view: View) => void }) {
  return (
    <footer className="app-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <div className="footer-mark">myEPFO</div>
          <p>
            Secure, simple access to your provident fund and pension services.
          </p>
          <div className="footer-secure">
            <LockKeyhole size={14} /> Government of India · EPFO
          </div>
        </div>
        <div className="footer-column">
          <strong>Explore</strong>
          <button onClick={() => onNavigate("dashboard")}>
            Dashboard <ChevronRight size={13} />
          </button>
          <button onClick={() => onNavigate("pf")}>
            PF account <ChevronRight size={13} />
          </button>
          <button onClick={() => onNavigate("contributions")}>
            Contributions <ChevronRight size={13} />
          </button>
        </div>
        <div className="footer-column">
          <strong>Get help</strong>
          <button onClick={() => onNavigate("support")}>
            <CircleHelp size={14} /> Support center
          </button>
          <button onClick={() => onNavigate("documents")}>
            <Globe2 size={14} /> Useful documents
          </button>
          <button onClick={() => onNavigate("notifications")}>
            <Phone size={14} /> Contact updates
          </button>
        </div>
        <div className="footer-status">
          <div className="footer-status-label">
            <span /> All systems operational
          </div>
          <p>Last updated today at 10:32 AM</p>
          <button onClick={() => onNavigate("support")}>
            Visit help center <ChevronRight size={14} />
          </button>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2024 Employees&apos; Provident Fund Organisation</span>
        <div>
          <button>Privacy</button>
          <button>Terms of use</button>
          <button>Accessibility</button>
        </div>
        <span className="footer-access">
          <Check size={13} /> WCAG-ready service
        </span>
      </div>
    </footer>
  );
}
