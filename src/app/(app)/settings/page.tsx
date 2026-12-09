import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { cn } from "@/lib/utils/cn";

const SECTIONS = [
  { id: "account", label: "Account" },
  { id: "templates", label: "Templates" },
  { id: "data", label: "Data" },
];

function Field({
  id,
  label,
  defaultValue,
  readOnly = false,
  type = "text",
}: {
  id: string;
  label: string;
  defaultValue?: string;
  readOnly?: boolean;
  type?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-[12px] font-medium leading-4 text-text-secondary">
        {label}
      </label>
      <input
        id={id}
        type={type}
        defaultValue={defaultValue}
        readOnly={readOnly}
        className="h-8 w-full rounded-md border border-border-strong bg-surface-sunken px-[13px] text-[13px] leading-[19px] text-text-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus-ring read-only:text-text-secondary"
      />
    </div>
  );
}

function SectionHeading({ title }: { title: string }) {
  return (
    <h2 className="text-[16px] font-semibold leading-[22px] tracking-[-0.1px] text-text-primary">
      {title}
    </h2>
  );
}

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ section?: string }>;
}) {
  const { section } = await searchParams;
  const active = SECTIONS.some((item) => item.id === section) ? section : "account";

  return (
    <AppShell
      crumbs={[{ label: "Today", href: "/" }, { label: "Settings", href: "/settings" }]}
    >
      <div className="flex flex-col gap-6">
        <h1 className="text-[24px] font-semibold leading-[30px] tracking-[-0.3px] text-text-primary">
          Settings
        </h1>

        <div className="flex items-start gap-6">
          <nav aria-label="Settings sections" className="flex w-[200px] shrink-0 flex-col gap-1">
            {SECTIONS.map((item) => {
              const isActive = active === item.id;
              return (
                <Link
                  key={item.id}
                  href={`/settings?section=${item.id}`}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex h-8 items-center px-3 text-[13px] leading-[19px] text-text-secondary hover:bg-surface-sunken",
                    isActive &&
                      "border-l-2 border-accent-default bg-accent-subtle pl-2.5 text-text-primary",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex w-full max-w-[608px] flex-col gap-6">
            {active === "account" && (
              <>
                <section className="flex flex-col gap-3">
                  <SectionHeading title="Account" />
                  <Field id="email" label="Email" defaultValue="dev@mobtrack.local" readOnly />
                </section>

                <section className="flex flex-col gap-3 border-t border-border-subtle pt-6">
                  <SectionHeading title="Change password" />
                  <Field id="current-password" label="Current password" type="password" />
                  <Field id="new-password" label="New password" type="password" />
                  <Field id="confirm-password" label="Confirm password" type="password" />
                  <div>
                    <button
                      type="button"
                      className="flex h-7 items-center rounded-md bg-accent-default px-3 text-[12px] leading-4 text-white hover:bg-accent-hover"
                    >
                      Save
                    </button>
                  </div>
                </section>

                <section className="flex items-center justify-between gap-4 border-t border-border-subtle pt-6">
                  <div className="flex flex-col gap-0.5">
                    <SectionHeading title="Session" />
                    <p className="text-[13px] leading-[19px] text-text-secondary">
                      Sign out of this browser session.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="flex h-7 shrink-0 items-center rounded-md border border-border-strong bg-surface-raised px-3 text-[12px] leading-4 text-text-primary hover:bg-surface-sunken"
                  >
                    Sign out
                  </button>
                </section>
              </>
            )}

            {active === "templates" && (
              <section className="flex flex-col gap-3">
                <SectionHeading title="Templates" />
                <div className="flex items-center justify-between gap-4 border-t border-border-subtle pt-3">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[14px] leading-[21px] text-text-primary">Mobile App</span>
                    <span className="text-[13px] leading-[19px] text-text-muted">
                      Tab, five modules, and their sub modules. No tasks.
                    </span>
                  </div>
                  <button
                    type="button"
                    className="flex h-7 shrink-0 items-center rounded-md border border-border-strong bg-surface-raised px-3 text-[12px] leading-4 text-text-primary"
                  >
                    Apply to new tab
                  </button>
                </div>
              </section>
            )}

            {active === "data" && (
              <>
                <section className="flex flex-col gap-3">
                  <SectionHeading title="Export" />
                  <p className="text-[13px] leading-[19px] text-text-secondary">
                    Download every tab, module, sub module, task, log entry, and attachment.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="flex h-7 items-center rounded-md border border-border-strong bg-surface-raised px-3 text-[12px] leading-4 text-text-primary"
                    >
                      Download Markdown (.zip)
                    </button>
                    <button
                      type="button"
                      className="flex h-7 items-center rounded-md border border-border-strong bg-surface-raised px-3 text-[12px] leading-4 text-text-primary"
                    >
                      Download JSON
                    </button>
                  </div>
                </section>

                <section className="flex flex-col gap-3 border-t border-border-subtle pt-6">
                  <SectionHeading title="Import" />
                  <p className="text-[13px] leading-[19px] text-text-secondary">
                    Replace all data or merge a previous export. Replace asks you to type IMPORT.
                  </p>
                  <Field id="import-file" label="File" type="file" />
                </section>

                <section className="flex flex-col gap-3 border-t border-border-subtle pt-6">
                  <SectionHeading title="Danger zone" />
                  <p className="text-[13px] leading-[19px] text-destructive-text">
                    Delete all data removes every record and every stored file. This cannot be undone.
                  </p>
                  <div>
                    <button
                      type="button"
                      className="flex h-7 items-center rounded-md bg-destructive-default px-3 text-[12px] leading-4 text-white"
                    >
                      Delete all data
                    </button>
                  </div>
                </section>
              </>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
