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
import { Login } from "./Login";
import type { View } from "./types";
import { Icon } from "./ui";

function EpfoApp() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [authChecked, setAuthChecked] = useState<boolean>(false);
  const [active, setActive] = useState<View>("dashboard");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("epfo_session_token");
      if (token) {
        setIsAuthenticated(true);
      }
      setAuthChecked(true);
    }
  }, []);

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

  const handleLoginSuccess = (token: string) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("epfo_session_token", token);
    }
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("epfo_session_token");
    }
    setIsAuthenticated(false);
  };

  if (!authChecked) {
    return null;
  }

  if (!isAuthenticated) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="app-shell">
      <Sidebar
        active={active}
        setActive={navigate}
        open={menuOpen}
        close={() => setMenuOpen(false)}
        unreadCount={unreadCount}
        onLogout={handleLogout}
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
