import { HomeShell } from "@/components/layout/HomeShell";

export default function AnalyticsPage() {
  return (
    <HomeShell>
      <div className="projects-page">
        <h1 className="projects-page__title">Analytics</h1>
        <p style={{ color: "var(--genie-text-muted)", fontSize: "0.875rem" }}>
          Project analytics and reporting will appear here.
        </p>
      </div>
    </HomeShell>
  );
}
