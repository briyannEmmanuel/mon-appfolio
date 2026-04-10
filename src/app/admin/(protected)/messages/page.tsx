import type { Metadata } from "next";
import { deleteMessage, setMessageReadState } from "@/app/admin/(protected)/actions/messages";
import { listMessagesAdmin } from "@/lib/db/queries/admin";

export const metadata: Metadata = {
  title: "Messages",
};

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  const messages = await listMessagesAdmin();

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Messages contact</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Messages issus du formulaire public.</p>
      <div className="mt-8 overflow-x-auto rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
            <tr>
              <th className="px-4 py-3 font-medium text-zinc-700 dark:text-zinc-300">Date</th>
              <th className="px-4 py-3 font-medium text-zinc-700 dark:text-zinc-300">Nom</th>
              <th className="px-4 py-3 font-medium text-zinc-700 dark:text-zinc-300">Email</th>
              <th className="px-4 py-3 font-medium text-zinc-700 dark:text-zinc-300">Sujet</th>
              <th className="px-4 py-3 font-medium text-zinc-700 dark:text-zinc-300">Lu</th>
              <th className="px-4 py-3 font-medium text-zinc-700 dark:text-zinc-300">Actions</th>
            </tr>
          </thead>
          <tbody>
            {messages.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-zinc-500">
                  Aucun message.
                </td>
              </tr>
            ) : (
              messages.map((m) => (
                <tr key={m.id} className="border-b border-zinc-100 dark:border-zinc-800">
                  <td className="px-4 py-3 whitespace-nowrap text-zinc-600 dark:text-zinc-400">
                    {new Date(m.createdAt).toLocaleString("fr-FR")}
                  </td>
                  <td className="px-4 py-3 text-zinc-900 dark:text-zinc-50">{m.name}</td>
                  <td className="px-4 py-3">
                    <a href={`mailto:${m.email}`} className="text-zinc-700 underline dark:text-zinc-300">
                      {m.email}
                    </a>
                  </td>
                  <td className="max-w-xs px-4 py-3">
                    <p className="truncate font-medium text-zinc-800 dark:text-zinc-200">{m.subject}</p>
                    <p className="mt-1 line-clamp-2 text-xs text-zinc-500">{m.message}</p>
                  </td>
                  <td className="px-4 py-3">
                    <form action={setMessageReadState} className="flex flex-col gap-1">
                      <input type="hidden" name="id" value={m.id} />
                      <input type="hidden" name="read" value={m.read ? "false" : "true"} />
                      <button
                        type="submit"
                        className="text-left text-xs font-medium text-zinc-700 underline dark:text-zinc-300"
                      >
                        {m.read ? "Marquer non lu" : "Marquer lu"}
                      </button>
                    </form>
                  </td>
                  <td className="px-4 py-3">
                    <form action={deleteMessage}>
                      <input type="hidden" name="id" value={m.id} />
                      <button type="submit" className="text-xs font-medium text-red-600 underline dark:text-red-400">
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
