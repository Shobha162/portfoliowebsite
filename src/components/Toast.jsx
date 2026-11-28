import React from 'react';
import { Check } from 'lucide-react';

export default function Toast({ toasts }) {
  if (!toasts.length) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className="toast toast-success toast-animate">
          <Check size={16} color="#10b981" />
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
