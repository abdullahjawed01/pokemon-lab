"use client";

import { ReactNode } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

export default function Modal({
  open,
  onClose,
  children,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">

      {/* Overlay */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      {/* Modal */}
      <div className="relative bg-gray-900 border border-white/10 text-black
 rounded-lg shadow-xl p-6 max-w-lg w-full z-10">

        {children}

        <button
          onClick={onClose}
          className="mt-4 w-full bg-red-500 text-black py-2 rounded"
        >
          Close
        </button>

      </div>
    </div>
  );
}
