"use client";

import { Radio } from "lucide-react";
import { useEffect, useState } from "react";
import type { ServerStatus } from "@/lib/server-status";

type StatusBeaconProps = {
  initialStatus: ServerStatus;
};

const numberFormat = new Intl.NumberFormat("pt-BR");

export function StatusBeacon({ initialStatus }: StatusBeaconProps) {
  const [status, setStatus] = useState(initialStatus);

  useEffect(() => {
    let cancelled = false;

    async function loadStatus() {
      try {
        const response = await fetch("/api/server-status", {
          cache: "no-store"
        });

        if (!response.ok || cancelled) {
          return;
        }

        const payload = (await response.json()) as ServerStatus;
        setStatus(payload);
      } catch {
        return;
      }
    }

    void loadStatus();
    const interval = window.setInterval(() => void loadStatus(), 60_000);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, []);

  const hasCommunity = typeof status.memberCount === "number" && status.memberCount > 0;

  return (
    <div className="grid gap-4 rounded-lg border border-amber-300/20 bg-amber-300/[0.05] p-4 text-sm text-amber-100">
      <div className="flex items-center gap-3">
        <span className="relative grid h-8 w-8 place-items-center rounded border border-amber-300/30">
          <span className="absolute h-2 w-2 animate-ping rounded-full bg-amber-300" />
          <Radio size={15} />
        </span>
        <div>
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-amber-200/80">
            Estado do beta
          </p>
          <p className="text-amber-50">{status.message}</p>
        </div>
      </div>

      {hasCommunity ? (
        <dl className="grid grid-cols-2 gap-3 border-t border-amber-300/15 pt-4">
          <div>
            <dt className="text-[0.66rem] font-bold uppercase tracking-[0.12em] text-amber-200/70">
              Membros no Discord
            </dt>
            <dd className="display mt-1 text-3xl leading-none text-white">
              {numberFormat.format(status.memberCount as number)}
            </dd>
          </div>
          <div>
            <dt className="flex items-center gap-1.5 text-[0.66rem] font-bold uppercase tracking-[0.12em] text-emerald-200/80">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300/70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
              </span>
              Online agora
            </dt>
            <dd className="display mt-1 text-3xl leading-none text-emerald-100">
              {numberFormat.format((status.onlineCount as number) ?? 0)}
            </dd>
          </div>
        </dl>
      ) : null}

      {status.nextTestWindow ? (
        <p className="border-t border-amber-300/15 pt-3 text-xs text-amber-100/75">
          Próxima janela: {status.nextTestWindow}
        </p>
      ) : null}
    </div>
  );
}
