"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchApi } from "@/services/apiClient";
import type {
  ClaimItem,
  DashboardData,
  KycItem,
  NotificationItem,
  PfAccountData,
  UserProfile,
} from "@/types/api";

export function useFetchData<T>(endpoint: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await fetchApi<T>(endpoint);
    if (res.success && res.data) {
      setData(res.data);
    } else {
      setError(res.error || "Failed to fetch data");
    }
    setLoading(false);
  }, [endpoint]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return { data, loading, error, refetch: loadData, setData };
}

export function useDashboardData() {
  return useFetchData<DashboardData>("/api/dashboard");
}

export function useUserProfile() {
  return useFetchData<UserProfile>("/api/user");
}

export function usePfData() {
  return useFetchData<PfAccountData>("/api/pf");
}

export function useClaimsData() {
  const fetchState = useFetchData<ClaimItem[]>("/api/claims");

  const submitClaim = async (claimData: { claimType: string; amount: string; formType?: string }) => {
    const res = await fetchApi<ClaimItem>("/api/claims", {
      method: "POST",
      body: JSON.stringify(claimData),
    });
    if (res.success) {
      fetchState.refetch();
    }
    return res;
  };

  return { ...fetchState, submitClaim };
}

export function useKycData() {
  const fetchState = useFetchData<KycItem[]>("/api/kyc");

  const updateKyc = async (kycData: { documentType: string; documentNumber: string }) => {
    const res = await fetchApi<KycItem[]>("/api/kyc", {
      method: "POST",
      body: JSON.stringify(kycData),
    });
    if (res.success) {
      fetchState.refetch();
    }
    return res;
  };

  return { ...fetchState, updateKyc };
}

export function useNotificationsData() {
  const fetchState = useFetchData<{ items: NotificationItem[]; unreadCount: number }>("/api/notifications");

  const markAllRead = async () => {
    const res = await fetchApi<{ items: NotificationItem[]; unreadCount: number }>("/api/notifications", {
      method: "POST",
      body: JSON.stringify({ action: "markAllRead" }),
    });
    if (res.success) {
      fetchState.refetch();
    }
    return res;
  };

  return { ...fetchState, markAllRead };
}
