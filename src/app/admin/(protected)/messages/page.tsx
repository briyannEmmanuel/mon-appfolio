import type { Metadata } from "next";
import { deleteMessage, setMessageReadState } from "@/app/admin/(protected)/actions/messages";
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
        description="Messages issus du formulaire public."
      />
      <div className="admin-table-wrap mt-6">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr>
              <th>Date</th>
              <th>Nom</th>
              <th>Email</th>
              <th>Sujet</th>
              <th>Lu</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {messages.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                  Aucun message.
                </td>
              </tr>
            ) : (
              messages.map((m) => (
                <tr key={m.id}>
                  <td className="px-4 py-3 whitespace-nowrap text-slate-600">
                    {new Date(m.createdAt).toLocaleString("fr-FR")}
                  </td>
                  <td className="px-4 py-3 text-slate-900">{m.name}</td>
                  <td className="px-4 py-3">
                    <a href={`mailto:${m.email}`} className="admin-link-action">
                      {m.email}
                    </a>
                  </td>
                  <td className="max-w-xs px-4 py-3">
                    <p className="truncate font-medium text-slate-800">{m.subject}</p>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-500">{m.message}</p>
                  </td>
                  <td className="px-4 py-3">
                    <form action={setMessageReadState} className="flex flex-col gap-1">
                      <input type="hidden" name="id" value={m.id} />
                      <input type="hidden" name="read" value={m.read ? "false" : "true"} />
                      <button type="submit" className="admin-link-action text-left text-xs">
                        {m.read ? "Marquer non lu" : "Marquer lu"}
                      </button>
                    </form>
                  </td>
                  <td className="px-4 py-3">
                    <form action={deleteMessage}>
                      <input type="hidden" name="id" value={m.id} />
                      <button type="submit" className="text-xs font-medium text-red-600 underline">
                        Supprimer
                      </button>
                    </form>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
