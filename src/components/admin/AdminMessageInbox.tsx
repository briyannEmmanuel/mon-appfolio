import { deleteMessage, setMessageReadState } from "@/app/admin/(protected)/actions/messages";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { formatAdminDate } from "@/lib/admin/format";

type Message = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: Date;
};

type Props = {
  messages: Message[];
};

function initials(name: string) {
  return name.trim().slice(0, 1).toUpperCase() || "?";
}

export function AdminMessageInbox({ messages }: Props) {
  if (messages.length === 0) {
    return (
      <AdminEmptyState
        title="Boîte de réception vide"
        description="Les messages du formulaire de contact apparaîtront ici."
      />
    );
  }

  return (
    <ul className="admin-card divide-y admin-list-divider overflow-hidden">
      {messages.map((m) => (
        <li key={m.id}>
          <div className={`admin-inbox-item ${!m.read ? "admin-inbox-item--unread" : ""}`}>
            <div className="flex gap-4">
              <div className="admin-inbox-avatar" aria-hidden>
                {initials(m.name)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-slate-900">{m.name}</p>
                    <p className="text-xs text-slate-500">{formatAdminDate(m.createdAt)}</p>
                  </div>
                  {!m.read ? (
                    <span className="admin-badge-active shrink-0">Non lu</span>
                  ) : (
                    <span className="admin-badge-draft shrink-0">Lu</span>
                  )}
                </div>
                <p className="mt-2 font-medium text-slate-800">{m.subject}</p>
                <p className="mt-1 line-clamp-2 text-sm text-slate-600">{m.message}</p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <a href={`mailto:${m.email}`} className="admin-link-action text-sm">
                    Répondre
                  </a>
                  <form action={setMessageReadState} className="inline">
                    <input type="hidden" name="id" value={m.id} />
                    <input type="hidden" name="read" value={m.read ? "false" : "true"} />
                    <button type="submit" className="admin-link-action text-sm">
                      {m.read ? "Marquer non lu" : "Marquer lu"}
                    </button>
                  </form>
                  <form action={deleteMessage} className="inline">
                    <input type="hidden" name="id" value={m.id} />
                    <button type="submit" className="admin-btn-danger text-xs">
                      Supprimer
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
