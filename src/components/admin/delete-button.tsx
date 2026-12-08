"use client";

import { useState, useTransition } from "react";
import type { FormState } from "./action-form";

export function DeleteButton({
  action,
  confirmText,
  children,
}: {
  action: () => Promise<FormState>;
  confirmText: string;
  children: React.ReactNode;
}) {
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();

  return (
    <>
      <button
        type="button"
        disabled={pending}
        className="btn-danger"
        onClick={() => {
          if (!window.confirm(confirmText)) return;
          startTransition(async () => setError((await action())?.error));
        }}
      >
        {children}
      </button>
      {error && <span role="alert" className="text-red-500">{error}</span>}
    </>
  );
}
