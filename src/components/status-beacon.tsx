"use client";

import { Radio, Users } from "lucide-react";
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

  return (
    <div className="grid gap-3 rounded border border-amber-300/20 bg-amber-300/5 p-4 text-sm text-amber-100">
      <div className="flex items-center gap-3">
        <span className="relative grid h-8 w-8 place-items-center rounded border border-amber-300/30">
          <span className="absolute h-2 w-2 animate-ping rounded-full bg-amber-300" />
          <Radio size={15} />
        </span>
        <div>
          <p className="text-[0.68rem] font-bold uppercase text-amber-200/70">
            Estado do beta
          </p>
          <p>{status.message}</p>
        </div>
      </div>
      {typeof status.onlineCount === "number" && status.onlineCount > 0 ? (
        <p className="flex items-center gap-2 border-t border-amber-300/10 pt-3 text-xs font-bold text-emerald-200">
          <Users size={14} />
          <span>
            <strong className="text-emerald-100">
              {numberFormat.format(status.onlineCount)}
            </strong>{" "}
            online agora no Discord oficial
          </span>
        </p>
      ) : null}
      {status.nextTestWindow ? (
        <p className="border-t border-amber-300/10 pt-3 text-xs text-amber-100/75">
          Próxima janela: {status.nextTestWindow}
        </p>
      ) : null}
    </div>
  );
}
