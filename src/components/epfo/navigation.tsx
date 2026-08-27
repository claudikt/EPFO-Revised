"use client";

import { useEffect, useState } from "react";
import {
  Bell,
  Check,
  ChevronRight,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  Menu,
  Search,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import { useUserProfile } from "@/hooks/useApiData";
import { activities, navGroups, titles } from "./data";
import type { View } from "./types";
import { Icon } from "./ui";

export function AppHeader({
  title,
  onMenu,
  onNavigate,
  unreadCount,
  setUnreadCount,
}: {
  title: string;
  onMenu: () => void;
  onNavigate: (view: View) => void;
  unreadCount: number;
  setUnreadCount: (count: number) => void;
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { data: user } = useUserProfile();

  const searchItems = Object.entries(titles).map(([view, label]) => ({
    view: view as View,
    label,
    detail: `Open your ${label.toLowerCase()} view`,
    icon:
      navGroups.flatMap((group) => group.items).find((item) => item.id === view)
        ?.icon || LayoutDashboard,
  }));

  const filteredItems = searchItems.filter((item) =>
    `${item.label} ${item.detail}`.toLowerCase().includes(query.toLowerCase()),
  );

  const closePanels = () => {
    setSearchOpen(false);
    setNotificationsOpen(false);
    setQuery("");
  };

  useEffect(() => {
    if (!searchOpen && !notificationsOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Element;
      if (
        !target.closest(".header-popover") &&
        !target.closest(".header-actions")
      )
        closePanels();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePanels();
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [searchOpen, notificationsOpen]);

  return (
    <header className="app-header">
      <button
        className="mobile-menu"
        onClick={onMenu}
        aria-label="Open navigation"
      >
        <Menu />
      </button>
      <div>
        <div className="eyebrow">EPFO · Member portal</div>
        <h1>{title}</h1>
      </div>
      <div className="header-actions">
        <button
          className={`icon-button ${searchOpen ? "icon-button-selected" : ""}`}
          aria-label="Search"
          onClick={() => {
            setSearchOpen(!searchOpen);
            setNotificationsOpen(false);
          }}
        >
          <Search size={19} />
        </button>
        <button
          className={`icon-button notification-button ${notificationsOpen ? "icon-button-selected" : ""}`}
          aria-label="Notifications"
          onClick={() => {
            setNotificationsOpen(!notificationsOpen);
            setSearchOpen(false);
          }}
        >
          <Bell size={19} />
          {unreadCount > 0 && <span />}
        </button>
        <button
          className="user-avatar"
          aria-label="Profile"
          onClick={() => onNavigate("profile")}
        >
          {user?.initials || "PV"}
        </button>
      </div>
      {searchOpen && (
        <div className="header-popover search-popover">
          <div className="popover-heading">
            <div>
              <strong>Search myEPFO</strong>
              <small>Find a service or account detail</small>
            </div>
            <button onClick={closePanels} aria-label="Close search">
              <X size={16} />
            </button>
          </div>
          <div className="popover-search">
            <Search size={18} />
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search balance, claims, KYC..."
              aria-label="Search myEPFO"
            />
          </div>
          <div className="search-results">
            {filteredItems.length ? (
              filteredItems.map((item) => (
                <button
                  className="search-result"
                  key={item.view}
                  onClick={() => {
                    onNavigate(item.view);
                    closePanels();
                  }}
                >
                  <span className="result-icon">
                    <Icon icon={item.icon} size={16} />
                  </span>
                  <span>
                    <strong>{item.label}</strong>
                    <small>{item.detail}</small>
                  </span>
                  <ChevronRight size={16} />
                </button>
              ))
            ) : (
              <div className="no-results">
                No myEPFO service matches “{query}”.
              </div>
            )}
          </div>
        </div>
      )}
      {notificationsOpen && (
        <div className="header-popover notification-popover">
          <div className="popover-heading">
            <div>
              <strong>Notifications</strong>
              <small>
                {unreadCount
                  ? `${unreadCount} updates need your attention`
                  : "You are all caught up"}
              </small>
            </div>
            <button onClick={closePanels} aria-label="Close notifications">
              <X size={16} />
            </button>
          </div>
          <div className="notification-summary">
            <div className="summary-icon">
              <Bell size={17} />
            </div>
            <p>
              {unreadCount
                ? "Your July contribution has arrived and your account is in good standing."
                : "There are no new alerts right now."}
            </p>
          </div>
          <div className="popover-notifications">
            {activities.map((activity) => (
              <button
                className="popover-notification"
                key={activity.title}
                onClick={() => {
                  onNavigate("notifications");
                  closePanels();
                }}
              >
                <span className={`activity-icon ${activity.tone}`}>
                  <Icon icon={activity.icon} size={14} />
                </span>
                <span>
                  <strong>{activity.title}</strong>
                  <small>{activity.detail}</small>
                  <em>{activity.time}</em>
                </span>
                <ChevronRight size={15} />
              </button>
            ))}
          </div>
          {unreadCount > 0 && (
            <button className="mark-read" onClick={() => setUnreadCount(0)}>
              <Check size={15} /> Mark all as read
            </button>
          )}
        </div>
      )}
    </header>
  );
}

export function Sidebar({
  active,
  setActive,
  open,
  close,
  unreadCount,
  onLogout,
}: {
  active: View;
  setActive: (view: View) => void;
  open: boolean;
  close: () => void;
  unreadCount: number;
  onLogout?: () => void;
}) {
  const { data: user } = useUserProfile();

  return (
    <>
      {open && <div className="sidebar-backdrop" onClick={close} />}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="brand">
        <div className="brand-mark">
          <ShieldCheck size={24} />
        </div>
        <div>
          <strong>myEPFO</strong>
          <span>Financial security hub</span>
        </div>
        <button
          className="close-sidebar"
          onClick={close}
          aria-label="Close navigation"
        >
          <X size={19} />
        </button>
      </div>
      <button
        className="member-pill"
        onClick={() => {
          setActive("profile");
          close();
        }}
      >
        <div className="member-avatar">{user?.initials || "PV"}</div>
        <div>
          <span>Welcome back</span>
          <strong>{user?.name || "Pranav Varshney"}</strong>
        </div>
        <ChevronRight size={16} />
      </button>
      <nav>
        {navGroups.map((group) => (
          <div className="nav-group" key={group.label}>
            <div className="nav-label">{group.label}</div>
            {group.items.map((item) => (
              <button
                key={item.id}
                className={`nav-item ${active === item.id ? "active" : ""}`}
                onClick={() => {
                  setActive(item.id as View);
                  close();
                }}
              >
                <Icon icon={item.icon} />
                <span>{item.label}</span>
                {item.id === "notifications" && unreadCount > 0 && (
                  <b className="nav-count">{unreadCount}</b>
                )}
              </button>
            ))}
          </div>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="secure-row">
          <LockKeyhole size={15} /> Secure session{" "}
          <span className="online-dot" />
        </div>
        <button
          className="profile-link"
          onClick={() => {
            setActive("profile");
            close();
          }}
        >
          <UserRound size={17} /> Profile & security <ChevronRight size={15} />
        </button>
        {onLogout && (
          <button
            className="profile-link sign-out-btn"
            onClick={() => {
              onLogout();
              close();
            }}
          >
            <LogOut size={17} /> Sign Out <ChevronRight size={15} />
          </button>
        )}
      </div>
    </aside>
  </>
);
}
