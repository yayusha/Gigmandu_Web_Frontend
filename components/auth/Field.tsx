"use client";

import { useState, type InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string };

export default function Field({ label, error, type, ...input }: Props) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <label className="block">
        {label}
        <input
          {...input}
          type={isPassword && show ? "text" : type}
          aria-invalid={!!error}
          className="mt-1 w-full border border-slate-400 px-2 py-2 text-sm aria-[invalid=true]:border-red-600"
        />
      </label>
      {isPassword && (
        <button type="button" onClick={() => setShow(!show)} className="text-xs text-slate-500">
          {show ? "Hide password" : "Show password"}
        </button>
      )}
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
    </div>
  );
}