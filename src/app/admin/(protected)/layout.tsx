import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { isAdminAuthenticated } from "@/lib/auth/admin-session";
import { getAdminUnreadMessageCount } from "@/lib/db/queries/admin";

export default async function AdminProtectedLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  const unreadMessages = await getAdminUnreadMessageCount();

  return <AdminShell unreadMessages={unreadMessages}>{children}</AdminShell>;
}
