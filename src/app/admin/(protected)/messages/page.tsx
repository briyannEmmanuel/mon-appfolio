import type { Metadata } from "next";
import { AdminMessageInbox } from "@/components/admin/AdminMessageInbox";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { listMessagesAdmin } from "@/lib/db/queries/admin";

export const metadata: Metadata = {
  title: "Messages",
};

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  const messages = await listMessagesAdmin();

  return (
    <div>
      <AdminPageHeader
        title="Messages contact"
        description="Boîte de réception des messages du formulaire public."
      />
      <div className="mt-6">
        <AdminMessageInbox messages={messages} />
      </div>
    </div>
  );
}
