"use client";

import { useState } from "react";

import { MaterialIcon } from "@/components/shared/material-icon";
import type { Leader } from "@/lib/content";
import { cn } from "@/lib/utils";

export function LeaderCard({ leader }: { leader: Leader }) {
  const [expanded, setExpanded] = useState(false);
  const paragraphs = leader.bio.split("\n\n").filter(Boolean);
  const initials = leader.name
    .replace(/^(Dr\.|Mr\.|Ms\.|Mrs\.)\s*/i, "")
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

  return (
    <article className="premium-card flex flex-col overflow-hidden">
      <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-brand/10 via-surface-container-low to-secondary/10">
        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-border/60 bg-card shadow-sm">
          <span className="text-xl font-semibold tracking-tight text-muted-foreground">{initials}</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-secondary">Advisor</p>
        <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-foreground">
          {leader.name}
          {leader.credentials ? (
            <span className="mt-1 block text-sm font-medium text-on-surface-variant">
              {leader.credentials}
            </span>
          ) : null}
        </h3>
        <p className="mt-2 text-sm font-medium leading-snug text-muted-foreground">{leader.role}</p>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-on-surface-variant">
          {(expanded ? paragraphs : paragraphs.slice(0, 1)).map((p) => (
            <p key={p.slice(0, 48)}>{p}</p>
          ))}
        </div>
        {paragraphs.length > 1 && (
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:text-secondary"
          >
            {expanded ? "Show less" : "Read full bio"}
            <MaterialIcon
              name="expand_more"
              className={cn("text-base transition-transform", expanded && "rotate-180")}
            />
          </button>
        )}
      </div>
    </article>
  );
}
