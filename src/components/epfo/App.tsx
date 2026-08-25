"use client";

import { useState, useSyncExternalStore } from "react";
import {
  FileCheck2,
  FileText,
  Home as House,
  UserRound,
  WalletCards,
} from "lucide-react";
import { titles, viewFromHash } from "./data";
import { AppHeader, Sidebar } from "./navigation";
import { Dashboard } from "./Dashboard";
import { WorkflowView } from "./Workflows";
import { Footer } from "./Footer";
import type { View } from "./types";
import { Icon } from "./ui";
function EpfoApp() {
  const active = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("popstate", onStoreChange);
      window.addEventListener("hashchange", onStoreChange);
      return () => {
        window.removeEventListener("popstate", onStoreChange);
        window.removeEventListener("hashchange", onStoreChange);
      };
    },
    viewFromHash,
    () => "dashboard" as View,
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(3);
  const isDashboard = active === "dashboard";
  const navigate = (view: View) => {
    window.history.pushState({ view }, "", `#${view}`);
    window.dispatchEvent(new PopStateEvent("popstate", { state: { view } }));
  };
  return (
    <div className="app-shell">
      <Sidebar
        active={active}
        setActive={navigate}
        open={menuOpen}
        close={() => setMenuOpen(false)}
        unreadCount={unreadCount}
      />
      <main className="main-content">
        <AppHeader
          title={titles[active]}
          onMenu={() => setMenuOpen(true)}
          onNavigate={navigate}
          unreadCount={unreadCount}
          setUnreadCount={setUnreadCount}
        />
        {isDashboard ? (
          <Dashboard setActive={navigate} />
        ) : (
          <WorkflowView
            view={active}
            setActive={navigate}
            setUnreadCount={setUnreadCount}
          />
        )}
        <Footer onNavigate={navigate} />
      </main>
      <div className="mobile-bottom-nav">
        {[
          ["dashboard", House],
          ["pf", WalletCards],
          ["claims", FileCheck2],
          ["documents", FileText],
          ["profile", UserRound],
        ].map(([id, icon]) => (
          <button
            key={id as string}
            className={active === id ? "active" : ""}
            onClick={() => navigate(id as View)}
          >
            <Icon icon={icon as React.ElementType} size={19} />
            <span>
              {id === "dashboard"
                ? "Home"
                : id === "pf"
                  ? "PF"
                  : id === "claims"
                    ? "Claims"
                    : id === "documents"
                      ? "Docs"
                      : "Profile"}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default EpfoApp;
