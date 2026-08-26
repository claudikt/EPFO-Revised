"use client";

export function SkeletonBox({
  height = "20px",
  width = "100%",
  className = "",
}: {
  height?: string;
  width?: string;
  className?: string;
}) {
  return (
    <div
      className={`skeleton-loader ${className}`}
      style={{
        height,
        width,
        backgroundColor: "#e8eff1",
        borderRadius: "6px",
        animation: "pulse 1.5s infinite ease-in-out",
      }}
    />
  );
}

export function DashboardSkeleton() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px", padding: "20px 0" }}>
      <div style={{ height: "140px", backgroundColor: "#e2e9ec", borderRadius: "10px" }} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} style={{ height: "100px", backgroundColor: "#e8eff1", borderRadius: "10px" }} />
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
        <div style={{ height: "240px", backgroundColor: "#e8eff1", borderRadius: "10px" }} />
        <div style={{ height: "240px", backgroundColor: "#e8eff1", borderRadius: "10px" }} />
      </div>
    </div>
  );
}
