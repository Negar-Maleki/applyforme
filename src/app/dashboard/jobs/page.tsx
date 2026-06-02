import DashboardLayout from "@/components/layout/DashboardLayout";
import JobAnalysisPanel from "@/components/jobs/JobAnalysisPanel";

export const metadata = { title: "Analyse Job — ApplyForMe" };

export default function JobsPage() {
  return (
    <DashboardLayout
      title="Analyse Job"
      subtitle="Paste a job description — AI will extract requirements and score your fit"
    >
      <JobAnalysisPanel />
    </DashboardLayout>
  );
}
