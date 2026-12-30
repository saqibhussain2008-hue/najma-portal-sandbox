"use client";

import { useFormStatus } from "react-dom";

type ActionButtonProps = {
  children: React.ReactNode;
  pendingText: string;
  className: string;
};

export function ActionButton({ children, pendingText, className }: ActionButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`cursor-pointer transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {pending ? pendingText : children}
    </button>
  );
}
