"use client";

import { AnimatePresence, motion } from "framer-motion";

export default function ConfirmDialog({ open, title = "Are you sure?", message, confirmLabel = "Delete", onConfirm, onCancel }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-noir/45"
            onClick={onCancel}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-sm admin-panel p-6"
          >
            <h4 className="font-serif text-xl font-light text-espresso">{title}</h4>
            {message && <p className="mt-2 font-sans text-sm text-ink">{message}</p>}
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={onCancel} className="admin-btn admin-btn-ghost">
                Cancel
              </button>
              <button onClick={onConfirm} className="admin-btn admin-btn-danger">
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
