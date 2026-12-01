"use client";

import { useState } from "react";
import { Button } from "@/components/ui";
import { formatMobile, PAYEE_PLACEHOLDER, type Payee } from "@/lib/payee";

/**
 * The other way to pay: the GCash number(s) players can send to instead of scanning, each with a copy
 * button. The first is whoever the QR pays (placeholder while blank); a second is optional.
 */
export function PayeeDetails({ payees }: { payees: Payee[] }) {
  const [copied, setCopied] = useState<number | null>(null);
  const rows = payees.map((p, i) => ({
    number: p.number ?? PAYEE_PLACEHOLDER.number,
    name: p.name ?? (i === 0 ? PAYEE_PLACEHOLDER.name : null),
  }));

  async function copy(i: number) {
    try {
      await navigator.clipboard.writeText(rows[i].number);
      setCopied(i);
      setTimeout(() => setCopied((c) => (c === i ? null : c)), 2000);
    } catch {
      // clipboard blocked: the number is on screen to type by hand
    }
  }

  return (
    <div className="rounded-md border border-fg/15 bg-well p-4">
      <p className="text-xs font-bold uppercase tracking-wider text-ink">
        {rows.length > 1 ? "Can't scan? Send to either GCash number" : "Can't scan? Send to this GCash number"}
      </p>
      <ul className="mt-2 divide-y divide-fg/10">
        {rows.map((r, i) => (
          <li key={i} className="flex flex-wrap items-center justify-between gap-3 py-2 first:pt-0 last:pb-0">
            <div className="min-w-0">
              <p className="score text-2xl tracking-wide">{formatMobile(r.number)}</p>
              {r.name && <p className="truncate text-sm font-semibold">{r.name}</p>}
            </div>
            <Button type="button" size="sm" variant="secondary" onClick={() => copy(i)}>
              {copied === i ? "Copied" : "Copy number"}
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
