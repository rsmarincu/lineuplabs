"use client";

import { FormEvent, useEffect, useState } from "react";

type EarlyAccessModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function EarlyAccessModal({ isOpen, onClose }: EarlyAccessModalProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/early-access", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        const payload = (await response.json()) as { error?: string };
        setStatus("error");
        setErrorMessage(payload.error ?? "Could not save your email.");
        return;
      }

      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-5">
      <button
        type="button"
        aria-label="Close modal"
        className="absolute inset-0 bg-black/75 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md border border-white/20 bg-[#0b0b0b] p-6">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)]">
          Early Access
        </p>
        <h3 className="mt-2 text-2xl font-semibold uppercase leading-tight">
          Request Access
        </h3>
        <p className="mt-3 text-sm text-white/70">
          Enter your email and we will notify you when access opens.
        </p>

        {status === "success" ? (
          <div className="mt-6 border border-[var(--accent-primary)] bg-[rgba(180,240,0,0.08)] p-4 text-sm text-[var(--accent-primary)]">
            You are on the list.
          </div>
        ) : (
          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <label className="block">
              <span className="mb-2 block text-xs uppercase tracking-[0.12em] text-white/70">
                Email
              </span>
              <input
                required
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@company.com"
                className="w-full border border-white/25 bg-black px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--accent-primary)]"
              />
            </label>
            {status === "error" ? (
              <p className="text-sm text-red-300">{errorMessage}</p>
            ) : null}
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "loading" ? "Saving..." : "Submit Email"}
            </button>
          </form>
        )}

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full border border-white/20 px-5 py-2 text-xs uppercase tracking-[0.1em] text-white/70 transition hover:border-white/35 hover:text-white"
        >
          Close
        </button>
      </div>
    </div>
  );
}
