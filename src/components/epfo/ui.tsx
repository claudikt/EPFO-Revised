"use client";

import { useState } from "react";
import type { ElementType, ReactNode } from "react";

export function Icon({
  icon: IconComponent,
  size = 18,
}: {
  icon: ElementType;
  size?: number;
}) {
  return <IconComponent size={size} strokeWidth={1.8} aria-hidden="true" />;
}

export function Button({
  children,
  variant = "primary",
  onClick,
  icon,
  disabled,
  type = "submit",
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  onClick?: () => void;
  icon?: ElementType;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}) {
  const [clicked, setClicked] = useState(false);
  const handleClick = () => {
    setClicked(true);
    onClick?.();
  };
  return (
    <button
      type={type}
      disabled={disabled}
      className={`button button-${variant}`}
      onClick={handleClick}
    >
      {icon && <Icon icon={icon} size={16} />}
      {clicked ? "Done" : children}
    </button>
  );
}

export function StatCard({
  label,
  value,
  change,
  accent,
}: {
  label: string;
  value: string;
  change?: string;
  accent?: string;
}) {
  return (
    <div className="stat-card">
      <div className="stat-label">
        {label}
        <span className={`stat-dot ${accent || ""}`} />
      </div>
      <div className="stat-value">{value}</div>
      {change && <div className="stat-change">↗ {change}</div>}
    </div>
  );
}
