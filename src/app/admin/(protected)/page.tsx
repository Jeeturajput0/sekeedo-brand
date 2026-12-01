import { AdminDashboard } from "@/components/admin/AdminDashboard";

/**
 * Admin overview. The protected layout already enforces authentication;
 * AdminDashboard fetches live figures from /api/admin/dashboard.
 */
export default function AdminDashboardPage() {
  return <AdminDashboard />;
}
