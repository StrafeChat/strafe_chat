"use client";

import { Fragment, useState } from "react";
import { Check, CircleHelp, Clock, Minus, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { APPS, CATEGORIES, FEATURE_GROUPS, type App, type Cell, type Mark } from "./data";

const DEFAULT_APPS = ["strafe", "discord", "fluxer", "stoat", "matrix"];

const marks: Record<Exclude<Mark, "t">, { icon: LucideIcon; label: string; tone: string }> = {
  y: { icon: Check, label: "Yes", tone: "text-primary" },
  p: { icon: Minus, label: "Partly", tone: "text-foreground" },
  n: { icon: X, label: "No", tone: "text-muted-foreground" },
  l: { icon: Clock, label: "Planned", tone: "text-foreground" },
  u: { icon: CircleHelp, label: "Not confirmed", tone: "text-muted-foreground" },
};

const NEEDS: { id: string; label: string }[] = [
  { id: "open", label: "Open source" },
  { id: "host", label: "Self-hosting" },
  { id: "fed", label: "Federation" },
  { id: "ads", label: "No ads" },
  { id: "ePm", label: "Encrypted private messages" },
  { id: "eRoom", label: "Encrypted community rooms" },
  { id: "eCall", label: "Encrypted calls" },
  { id: "voice", label: "Voice rooms" },
  { id: "screen", label: "Screen sharing" },
  { id: "threads", label: "Threads" },
  { id: "bots", label: "Bots" },
  { id: "android", label: "Android app" },
  { id: "ios", label: "iPhone app" },
];

const unknown: Cell = { mark: "u" };
const cellOf = (app: App, id: string) => app.cells[id] ?? unknown;
const meets = (app: App, needs: string[]) => needs.every((id) => cellOf(app, id).mark === "y");

function chip(on: boolean) {
  return `inline-flex min-h-9 items-center rounded-lg border px-3 text-sm transition-colors ${
    on
      ? "border-primary bg-primary text-primary-foreground hover:bg-primary-hover"
      : "border-input text-muted-foreground hover:bg-muted hover:text-foreground"
  }`;
}

function CellView({ cell }: { cell: Cell }) {
  if (cell.mark === "t") return <span className="text-foreground">{cell.note}</span>;
  const { icon: Icon, label, tone } = marks[cell.mark];
  return (
    <span className="flex items-start gap-2">
      <Icon className={`mt-0.5 size-4 shrink-0 ${tone}`} aria-hidden />
      <span>
        <span className={cell.mark === "n" || cell.mark === "u" ? "text-muted-foreground" : "text-foreground"}>
          {label}
        </span>
        {cell.note && <span className="block text-[13px] leading-snug text-muted-foreground">{cell.note}</span>}
      </span>
    </span>
  );
}

export function Comparison() {
  const [chosen, setChosen] = useState<string[]>(DEFAULT_APPS);
  const [needs, setNeeds] = useState<string[]>([]);
  const [onlyDifferences, setOnlyDifferences] = useState(false);

  const columns = APPS.filter((app) => chosen.includes(app.id));

  // Asking for something picks every app that has it. The app buttons still work afterwards.
  function toggleNeed(id: string) {
    const next = needs.includes(id) ? needs.filter((n) => n !== id) : [...needs, id];
    setNeeds(next);
    setChosen(next.length ? APPS.filter((app) => meets(app, next)).map((app) => app.id) : DEFAULT_APPS);
  }

  function toggleApp(id: string) {
    setChosen(chosen.includes(id) ? chosen.filter((c) => c !== id) : [...chosen, id]);
  }

  function pick(ids: string[]) {
    setNeeds([]);
    setChosen(ids);
  }

  const groups = FEATURE_GROUPS.map((group) => ({
    ...group,
    features: group.features.filter((feature) => {
      if (!onlyDifferences || columns.length < 2) return true;
      const seen = new Set(
        columns.map((app) => {
          const cell = cellOf(app, feature.id);
          return cell.mark === "t" ? cell.note : cell.mark;
        }),
      );
      return seen.size > 1;
    }),
  })).filter((group) => group.features.length > 0);

  const matching = APPS.filter((app) => meets(app, needs)).length;

  return (
    <div>
      <fieldset>
        <legend className="font-display text-xl font-semibold tracking-tight">What do you need?</legend>
        <p className="mt-1 text-sm text-muted-foreground">
          Pick as many as you like. We only count a full yes, so partly and planned don&apos;t match.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {NEEDS.map((need) => (
            <button
              key={need.id}
              type="button"
              aria-pressed={needs.includes(need.id)}
              onClick={() => toggleNeed(need.id)}
              className={chip(needs.includes(need.id))}
            >
              {need.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-10">
        <legend className="font-display text-xl font-semibold tracking-tight">Apps in the table</legend>
        <div className="mt-4 grid gap-4">
          {CATEGORIES.map((category) => (
            <div key={category.id} className="grid gap-2 sm:grid-cols-[9rem_1fr]">
              <span className="text-sm text-muted-foreground sm:pt-2">{category.label}</span>
              <div className="flex flex-wrap gap-2">
                {APPS.filter((app) => app.category === category.id).map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    aria-pressed={chosen.includes(app.id)}
                    onClick={() => toggleApp(app.id)}
                    className={chip(chosen.includes(app.id))}
                  >
                    {app.name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <p role="status" className="text-foreground">
          {needs.length
            ? `${matching} of ${APPS.length} apps have ${needs.length === 1 ? "that" : "all of that"}`
            : `Showing ${columns.length} of ${APPS.length} apps`}
        </p>
        <button type="button" onClick={() => pick(APPS.map((app) => app.id))} className="py-1 text-primary hover:underline">
          Show all
        </button>
        <button type="button" onClick={() => pick(DEFAULT_APPS)} className="py-1 text-primary hover:underline">
          Reset
        </button>
        <label className="flex cursor-pointer items-center gap-2 py-1 text-muted-foreground">
          <input
            type="checkbox"
            checked={onlyDifferences}
            onChange={(event) => setOnlyDifferences(event.target.checked)}
            className="size-4 accent-primary"
          />
          Only show differences
        </label>
      </div>

      {columns.length === 0 ? (
        <p className="mt-6 rounded-xl border border-border bg-card px-6 py-12 text-center text-muted-foreground">
          {needs.length ? "No app here has all of that. Try dropping one." : "Pick an app above to start."}
        </p>
      ) : (
        <div
          role="region"
          aria-label="Feature comparison table"
          tabIndex={0}
          className="mt-6 max-h-[85vh] overflow-auto rounded-xl border border-border bg-background"
        >
          <table className="w-full border-separate border-spacing-0 text-left text-sm">
            <thead>
              <tr>
                <th
                  scope="col"
                  className="sticky top-0 left-0 z-30 w-28 min-w-28 border-r border-b border-border bg-card px-3 py-4 font-medium text-muted-foreground sm:w-48 sm:min-w-48 sm:px-5"
                >
                  Feature
                </th>
                {columns.map((app) => (
                  <th
                    key={app.id}
                    scope="col"
                    className="sticky top-0 z-20 min-w-28 border-b border-border bg-card px-3 py-4 sm:min-w-40 sm:px-4"
                  >
                    <a href={`#${app.id}`} className="font-display text-base font-semibold hover:text-primary">
                      {app.name}
                    </a>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {groups.map((group) => (
                <Fragment key={group.title}>
                  <tr>
                    <th
                      scope="rowgroup"
                      colSpan={columns.length + 1}
                      className="border-b border-border bg-surface p-0 font-medium"
                    >
                      <span className="sticky left-0 inline-block px-3 py-2.5 sm:px-5">{group.title}</span>
                    </th>
                  </tr>
                  {group.features.map((feature) => (
                    <tr key={feature.id}>
                      <th
                        scope="row"
                        className="sticky left-0 z-10 border-r border-b border-border bg-background px-3 py-3 align-top font-medium sm:px-5"
                      >
                        {feature.label}
                        {feature.hint && (
                          <span className="mt-0.5 block text-xs leading-snug font-normal text-muted-foreground">
                            {feature.hint}
                          </span>
                        )}
                      </th>
                      {columns.map((app) => (
                        <td key={app.id} className="border-b border-border px-3 py-3 align-top sm:px-4">
                          <CellView cell={cellOf(app, feature.id)} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
