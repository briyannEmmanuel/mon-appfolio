"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ADMIN_COMMAND_ITEMS } from "@/config/admin-nav";
import { AdminNavIcon } from "@/components/admin/AdminNavIcon";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function AdminCommandPalette({ open, onClose }: Props) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ADMIN_COMMAND_ITEMS;
    return ADMIN_COMMAND_ITEMS.filter((item) => item.label.toLowerCase().includes(q));
  }, [query]);

  const navigate = useCallback(
    (href: string) => {
      onClose();
      setQuery("");
      router.push(href);
    },
    [onClose, router],
  );

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      }
      if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        navigate(filtered[activeIndex].href);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, filtered, activeIndex, navigate]);

  if (!open) return null;

  let lastGroup = "";

  return (
    <div className="admin-cmd-overlay" role="dialog" aria-modal="true" aria-label="Palette de commandes">
      <button type="button" className="absolute inset-0" aria-label="Fermer" onClick={onClose} />
      <div className="admin-cmd-panel relative">
        <input
          type="search"
          className="admin-cmd-input"
          placeholder="Où souhaitez-vous aller ?"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
          }}
          autoFocus
        />
        <div className="admin-cmd-list">
          {filtered.length === 0 ? (
            <p className="px-4 py-6 text-center text-sm text-slate-400">Aucun résultat.</p>
          ) : (
            filtered.map((item, idx) => {
              const showGroup = item.group !== lastGroup;
              lastGroup = item.group;
              return (
                <div key={item.href + item.label}>
                  {showGroup ? <p className="admin-cmd-group-label">{item.group}</p> : null}
                  <button
                    type="button"
                    className={`admin-cmd-item ${idx === activeIndex ? "admin-cmd-item--active" : ""}`}
                    onClick={() => navigate(item.href)}
                    onMouseEnter={() => setActiveIndex(idx)}
                  >
                    <AdminNavIcon href={item.href} className="h-4 w-4 shrink-0 opacity-70" />
                    {item.label}
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export function useAdminCommandPalette() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return {
    open,
    openPalette: () => setOpen(true),
    closePalette: () => setOpen(false),
  };
}
