"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Eye } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("dev@mobtrack.local");
  const [password, setPassword] = useState("");

  const signIn = (event?: FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    document.cookie = "mobtrack-bypass=1; path=/; max-age=86400";
    router.push("/");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-surface-base px-6">
      <section className="flex w-full max-w-[400px] flex-col gap-6 rounded-xl border border-border-subtle bg-surface-raised p-[25px]">
        <header className="flex flex-col gap-1">
          <h1 className="text-[32px] font-semibold leading-10 tracking-[-0.5px] text-text-primary">
            MobTrack
          </h1>
          <p className="text-[13px] leading-[19px] text-text-muted">
            Personal workspace for solo mobile development.
          </p>
        </header>

        <form className="flex flex-col gap-4" onSubmit={signIn}>
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-[12px] font-medium leading-4 text-text-secondary">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="dev@mobtrack.local"
              className="h-9 w-full rounded-md border border-border-strong bg-surface-sunken px-[13px] text-[14px] leading-[21px] text-text-primary placeholder:text-text-muted focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="password" className="text-[12px] font-medium leading-4 text-text-secondary">
              Password
            </label>
            <div className="relative flex items-center">
              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                className="h-9 w-full rounded-md border border-border-strong bg-surface-sunken py-[9px] pl-[13px] pr-[25px] text-[14px] leading-[21px] text-text-primary placeholder:text-text-muted focus:outline-none"
              />
              <button
                type="button"
                aria-label="Show password"
                className="absolute right-1 top-1 flex size-7 items-center justify-center rounded text-text-secondary"
              >
                <Eye size={16} strokeWidth={1.75} />
              </button>
            </div>
          </div>

          <div className="flex h-10 flex-col items-start pt-1">
            <button
              type="submit"
              className="flex h-9 w-full items-center justify-center rounded-md bg-accent-default px-3 text-[13px] leading-[19px] text-white hover:bg-accent-hover"
            >
              Sign in
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
