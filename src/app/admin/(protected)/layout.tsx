import dynamic from "next/dynamic";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth/admin-session";
import { getAdminUnreadMessageCount } from "@/lib/db/queries/admin";
import { getProfile } from "@/lib/db/queries/profile";

const AdminShell = dynamic(() => import("@/components/admin/AdminShell"), {
  ssr: true,
});

export default async function AdminProtectedLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  const [unreadMessages, profile] = await Promise.all([getAdminUnreadMessageCount(), getProfile()]);

  return (
    <AdminShell
      unreadMessages={unreadMessages}
      profile={
        profile
          ? { name: profile.name, photoUrl: profile.photoUrl, title: profile.title }
          : null
      }
    >
      {children}
    </AdminShell>
  );
}
