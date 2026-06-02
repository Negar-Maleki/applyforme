import DashboardLayout from "@/components/layout/DashboardLayout";
import CVUploadPanel from "@/components/cv-upload/CVUploadPanel";

export const metadata = {
  title: "My CVs — ApplyForMe",
};

export default function CVsPage() {
  return (
    <DashboardLayout
      title="My CVs"
      subtitle="Upload and manage the CVs used in your job applications"
    >
      <CVUploadPanel />
    </DashboardLayout>
  );
}
