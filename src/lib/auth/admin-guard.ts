import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth/admin-session";

export async function assertAdmin() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }
}
