"use client";

import { CheckCircle } from "lucide-react";

interface ThankYouModalProps {
  open: boolean;
  title?: string;
  message?: string;
  onClose: () => void;
}

export default function ThankYouModal({
  open,
  title = "Thank You!",
  message = "Your request has been submitted successfully. We will get back to you shortly.",
  onClose,
}: ThankYouModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="thank-you-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-lg bg-white p-8 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>
        <h2 id="thank-you-title" className="mb-2 text-2xl font-bold text-[#00418d]">
          {title}
        </h2>
        <p className="mb-6 text-gray-700">{message}</p>
        <button
          onClick={onClose}
          className="rounded bg-[#335f92] px-8 py-2 font-medium text-white hover:bg-[#00418d]"
        >
          Close
        </button>
      </div>
    </div>
  );
}