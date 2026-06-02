import DashboardLayout from "@/components/layout/DashboardLayout";
import ApplicationWorkspace from "@/components/applications/ApplicationWorkspace";

export const metadata = { title: "Application Workspace — ApplyForMe" };

export default function ApplicationsPage() {
  return (
    <DashboardLayout
      title="Application Workspace"
      subtitle="Review, edit, and export your AI-generated application"
    >
      <ApplicationWorkspace />
    </DashboardLayout>
  );
}
