type Props = {
  label: string;
  status: string;
  done: boolean;
};

function StatusIcon({ done }: { done: boolean }) {
  if (done) {
    return (
      <span className="admin-profile-review-icon admin-profile-review-icon--done" aria-hidden>
        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
        </svg>
      </span>
    );
  }
  return (
    <span className="admin-profile-review-icon" aria-hidden>
      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <circle cx="12" cy="12" r="9" strokeWidth={1.75} />
      </svg>
    </span>
  );
}

export function AdminProfileReviewItem({ label, status, done }: Props) {
  return (
    <li className={`admin-profile-review-item${done ? " admin-profile-review-item--done" : ""}`}>
      <div className="admin-profile-review-item-main">
        <StatusIcon done={done} />
        <span className="admin-profile-review-item-label">{label}</span>
      </div>
      <span className="admin-profile-review-item-status">{status}</span>
    </li>
  );
}
