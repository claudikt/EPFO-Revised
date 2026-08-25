"use client";

import { useState, useEffect } from "react";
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
  const [active, setActive] = useState<View>("dashboard");

  useEffect(() => {
    const initialView = viewFromHash();
    if (initialView !== "dashboard") {
      setActive(initialView);
    }

    const handleHashChange = () => {
      setActive(viewFromHash());
    };

    window.addEventListener("popstate", handleHashChange);
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("popstate", handleHashChange);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const [menuOpen, setMenuOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(3);
  const isDashboard = active === "dashboard";
  const navigate = (view: View) => {
    setActive(view);
    if (typeof window !== "undefined") {
      window.history.pushState({ view }, "", `#${view}`);
    }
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
