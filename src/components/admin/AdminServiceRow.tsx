import { deleteService, updateService } from "@/app/admin/(protected)/actions/services";
import { TrashIcon } from "@/components/admin/adminIcons";
import { adminInputClass } from "@/lib/admin/ui-classes";

type Props = {
  id: string;
  title: string;
  description: string;
  order: number;
};

function SaveIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M5 13l4 4L19 7" />
    </svg>
  );
}

export function AdminServiceRow({ id, title, description, order }: Props) {
  return (
    <li className="admin-offer-item">
      <form action={updateService} className="admin-offer-form">
        <input type="hidden" name="id" value={id} />

        <div className="admin-offer-layout">
          <span className="admin-offer-order" title="Ordre d'affichage">
            {order}
          </span>

          <div className="admin-offer-card">
            <div className="admin-offer-card-toolbar">
              <span className="admin-offer-card-label">Aperçu carte</span>
              <input
                id={`service-order-${id}`}
                name="order"
                type="number"
                defaultValue={order}
                aria-label="Ordre"
                title="Ordre d'affichage"
                className={`${adminInputClass} admin-offer-input-order`}
              />
            </div>

            <input
              id={`service-title-${id}`}
              name="title"
              defaultValue={title}
              required
              placeholder="Titre du service"
              aria-label="Titre"
              className={`${adminInputClass} admin-offer-input-title`}
            />

            <textarea
              id={`service-desc-${id}`}
              name="description"
              defaultValue={description}
              required
              rows={3}
              placeholder="Description affichée sur le site public"
              aria-label="Description"
              className={`${adminInputClass} admin-offer-input-desc`}
            />
          </div>

          <div className="admin-offer-actions">
            <button type="submit" className="admin-list-action" aria-label="Enregistrer" title="Enregistrer">
              <SaveIcon />
            </button>
            <button
              formAction={deleteService}
              type="submit"
              className="admin-list-action admin-list-action--danger"
              aria-label="Supprimer"
              title="Supprimer"
            >
              <TrashIcon />
            </button>
          </div>
        </div>
      </form>
    </li>
  );
}
