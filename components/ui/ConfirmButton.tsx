"use client";

export default function ConfirmButton({
  label,
  confirmText = "Are you sure?",
  onConfirm,
}: {
  label: string;
  confirmText?: string;
  onConfirm: () => void;
}) {
  return (
    <button
      className="btn danger"
      onClick={() => {
        if (confirm(confirmText)) onConfirm();
      }}
    >
      {label}
    </button>
  );
}
