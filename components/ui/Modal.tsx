"use client";

export default function Modal({
  open,
  title,
  children,
  onClose,
}: {
  open: boolean;
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div className="modalBackdrop">
      <div className="modalBox">
        <button className="modalClose" onClick={onClose}>✕</button>
        <h2>{title}</h2>
        {children}
      </div>
    </div>
  );
}
