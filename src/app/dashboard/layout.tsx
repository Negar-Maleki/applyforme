// Dashboard layout is handled per-page via DashboardLayout component
// so each page can pass its own title/subtitle.
export default function DashboardRootLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
