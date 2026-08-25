import type { ElementType } from "react";

export type View =
  | "dashboard"
  | "pf"
  | "contributions"
  | "claims"
  | "transfer"
  | "pension"
  | "documents"
  | "kyc"
  | "support"
  | "notifications"
  | "profile";

export type Activity = {
  icon: ElementType;
  tone: string;
  title: string;
  detail: string;
  time: string;
};

export type RouteConfig = {
  eyebrow: string;
  title: string;
  intro: string;
  icon: ElementType;
};
