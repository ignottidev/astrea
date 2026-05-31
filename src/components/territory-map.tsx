"use client";

import { Banknote, Castle, Flag, Shield, Swords } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { warMapNodes } from "@/lib/content";

type ZoneKey = "Nexus" | "Capital" | "Outpost" | "Guerra" | "Economia";

type Zone = {
  key: ZoneKey;
  label: string;
  icon: typeof Castle;
  emoji: string;
  accent: string;
};

// Ordem e dados (detalhe/role) vêm de warMapNodes; aqui ficam ícone, emoji e cor.
const zoneMeta: Record<ZoneKey, { icon: typeof Castle; emoji: string }> = {
  Nexus: { icon: Castle, emoji: "🏰" },
  Capital: { icon: Flag, emoji: "🚩" },
  Outpost: { icon: Shield, emoji: "🛡️" },
  Guerra: { icon: Swords, emoji: "⚔️" },
  Economia: { icon: Banknote, emoji: "🪙" }
};

const zones: Zone[] = warMapNodes.map((node) => ({
  key: node.name as ZoneKey,
  label: node.name,
  icon: zoneMeta[node.name as ZoneKey].icon,
  emoji: zoneMeta[node.name as ZoneKey].emoji,
  accent: node.accent
}));

// Chunks 18×18 num viewBox 200×150. Capital = 3×3 (os 9 chunks do Nexus L1).
const CHUNK = 18;
const capitalCols = [3, 4, 5];
const capitalRows = [2, 3, 4];
const NEXUS_COL = 4;
const NEXUS_ROW = 3;
const outpost = { col: 8, row: 1 };
const market = { col: 1, row: 4 };
const enemy = [
  { col: 7, row: 5 },
  { col: 8, row: 5 },
  { col: 7, row: 6 },
  { col: 8, row: 6 }
];
const enemyNexus = { col: 8, row: 6 };

function cx(col: number) {
  return col * CHUNK + CHUNK / 2;
}
function cy(row: number) {
  return row * CHUNK + CHUNK / 2;
}

function Chunk({
  col,
  row,
  fill,
  stroke,
  dashed = false,
  dim = false
}: {
  col: number;
  row: number;
  fill: string;
  stroke: string;
  dashed?: boolean;
  dim?: boolean;
}) {
  return (
    <rect
      x={col * CHUNK + 1}
      y={row * CHUNK + 1}
      width={CHUNK - 2}
      height={CHUNK - 2}
      rx={2.5}
      fill={fill}
      stroke={stroke}
      strokeWidth={0.9}
      strokeDasharray={dashed ? "2.4 2" : undefined}
      opacity={dim ? 0.28 : 1}
      style={{ transition: "opacity .3s ease" }}
    />
  );
}

export function TerritoryMap() {
  const [selected, setSelected] = useState<Zone>(zones[0]);

  const active = useMemo(() => {
    const map: Record<ZoneKey, boolean> = {
      Nexus: false,
      Capital: false,
      Outpost: false,
      Guerra: false,
      Economia: false
    };
    map[selected.key] = true;
    return map;
  }, [selected]);

  const selectedNode = warMapNodes.find((node) => node.name === selected.key) ?? warMapNodes[0];

  return (
    <div className="war-map relative overflow-hidden rounded-xl border border-white/10 bg-[#0b0a07]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_42%_45%,rgba(201,150,67,0.16),transparent_46%),radial-gradient(circle_at_82%_80%,rgba(143,47,60,0.18),transparent_44%)]" />

      <div className="relative flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-lg" aria-hidden="true">🗺️</span>
          <div>
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-amber-200/80">
              Mapa de território
            </p>
            <h3 className="display text-xl leading-none text-white">Nexus, claims e cerco</h3>
          </div>
        </div>
        <span className="hidden rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.1em] text-zinc-300 sm:inline">
          L1 · 9 chunks
        </span>
      </div>

      <div className="relative px-3 pt-3">
        <svg
          viewBox="0 0 200 150"
          className="w-full"
          role="img"
          aria-label="Mapa de chunks do Astrea: capital com Nexus ao centro, posto avançado, mercado e território inimigo na frente de guerra."
        >
          <defs>
            <radialGradient id="nexus-core-v2" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff3d6" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#c99643" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#c99643" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* grade de chunks de fundo */}
          {Array.from({ length: 11 }).map((_, i) => (
            <line
              key={`v${i}`}
              x1={i * CHUNK}
              y1={0}
              x2={i * CHUNK}
              y2={150}
              stroke="rgba(244,234,210,0.05)"
              strokeWidth={0.5}
            />
          ))}
          {Array.from({ length: 9 }).map((_, i) => (
            <line
              key={`h${i}`}
              x1={0}
              y1={i * CHUNK}
              x2={200}
              y2={i * CHUNK}
              stroke="rgba(244,234,210,0.05)"
              strokeWidth={0.5}
            />
          ))}

          {/* mercado */}
          <Chunk
            col={market.col}
            row={market.row}
            fill="rgba(215,122,61,0.16)"
            stroke="rgba(215,122,61,0.5)"
            dim={!active.Economia && !active.Capital}
          />

          {/* capital 3×3 */}
          {capitalRows.map((row) =>
            capitalCols.map((col) => {
              const isNexus = col === NEXUS_COL && row === NEXUS_ROW;
              return (
                <Chunk
                  key={`cap-${col}-${row}`}
                  col={col}
                  row={row}
                  fill={isNexus ? "rgba(201,150,67,0.26)" : "rgba(47,111,78,0.18)"}
                  stroke={isNexus ? "rgba(201,150,67,0.7)" : "rgba(47,111,78,0.5)"}
                  dim={!active.Capital && !active.Nexus && !(isNexus && active.Nexus)}
                />
              );
            })
          )}

          {/* outpost */}
          <Chunk
            col={outpost.col}
            row={outpost.row}
            fill="rgba(201,150,67,0.14)"
            stroke="rgba(201,150,67,0.6)"
            dashed
            dim={!active.Outpost && !active.Capital}
          />

          {/* território inimigo */}
          {enemy.map(({ col, row }) => (
            <Chunk
              key={`en-${col}-${row}`}
              col={col}
              row={row}
              fill="rgba(143,47,60,0.2)"
              stroke="rgba(143,47,60,0.55)"
              dim={!active.Guerra}
            />
          ))}

          {/* estradas */}
          <g stroke="rgba(214,169,79,0.4)" strokeWidth={0.8} strokeLinecap="round" fill="none">
            <path d={`M${cx(NEXUS_COL)},${cy(NEXUS_ROW)} L${cx(market.col)},${cy(market.row)}`} strokeDasharray="2 2" opacity={active.Economia || active.Capital ? 0.9 : 0.3} />
            <path d={`M${cx(NEXUS_COL)},${cy(NEXUS_ROW)} L${cx(outpost.col)},${cy(outpost.row)}`} strokeDasharray="2 2" opacity={active.Outpost || active.Capital ? 0.9 : 0.3} />
          </g>

          {/* frente de guerra */}
          <path
            d={`M${cx(6)},${cy(4) - 4} L${cx(6)},${cy(7)}`}
            stroke="rgba(143,47,60,0.85)"
            strokeWidth={1.1}
            strokeDasharray="3 2"
            className={active.Guerra ? "war-front-line" : ""}
            opacity={active.Guerra ? 1 : 0.4}
          />

          {/* halo do nexus */}
          <circle cx={cx(NEXUS_COL)} cy={cy(NEXUS_ROW)} r={16} fill="url(#nexus-core-v2)" className="nexus-halo" />

          {/* marcadores (emoji) */}
          <text x={cx(NEXUS_COL)} y={cy(NEXUS_ROW) + 3.4} textAnchor="middle" fontSize="9">🏰</text>
          <text x={cx(outpost.col)} y={cy(outpost.row) + 3} textAnchor="middle" fontSize="7" opacity={!active.Outpost && !active.Capital ? 0.4 : 1}>🛡️</text>
          <text x={cx(market.col)} y={cy(market.row) + 3} textAnchor="middle" fontSize="7" opacity={!active.Economia && !active.Capital ? 0.4 : 1}>🪙</text>
          <text x={cx(enemyNexus.col)} y={cy(enemyNexus.row) + 3.4} textAnchor="middle" fontSize="8" opacity={active.Guerra ? 1 : 0.45}>⚔️</text>
          {/* estandartes nas bordas da capital */}
          <text x={cx(capitalCols[0])} y={cy(capitalRows[0]) + 2.6} textAnchor="middle" fontSize="5.4" opacity={active.Capital ? 1 : 0.5}>🚩</text>
          <text x={cx(capitalCols[2])} y={cy(capitalRows[2]) + 2.6} textAnchor="middle" fontSize="5.4" opacity={active.Capital ? 1 : 0.5}>🚩</text>
        </svg>
      </div>

      {/* seletor de zonas */}
      <div className="relative grid grid-cols-5 gap-1 px-3 pt-1">
        {zones.map((zone) => {
          const Icon = zone.icon;
          const isActive = selected.key === zone.key;
          return (
            <motion.button
              key={zone.key}
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelected(zone)}
              aria-pressed={isActive}
              className={`flex flex-col items-center gap-1 rounded-lg border px-0.5 py-2 text-[0.5rem] font-bold uppercase leading-none tracking-[0.02em] transition ${
                isActive
                  ? "text-white"
                  : "border-white/10 bg-black/30 text-zinc-400 hover:border-white/25 hover:text-zinc-200"
              }`}
              style={
                isActive
                  ? { borderColor: `${zone.accent}`, background: `${zone.accent}1f`, color: "#fff" }
                  : undefined
              }
            >
              <Icon size={16} style={{ color: isActive ? zone.accent : undefined }} />
              {zone.label}
            </motion.button>
          );
        })}
      </div>

      {/* painel de detalhe da zona */}
      <div className="relative m-3 rounded-lg border bg-black/40 p-4 backdrop-blur" style={{ borderColor: `${selected.accent}55` }}>
        <div className="flex items-center gap-2">
          <span className="text-base" aria-hidden="true">{selected.emoji}</span>
          <p className="text-[0.66rem] font-bold uppercase tracking-[0.1em]" style={{ color: selected.accent }}>
            {selectedNode.role}
          </p>
        </div>
        <h4 className="display mt-1.5 text-2xl text-white">{selected.label}</h4>
        <p className="mt-2 text-sm leading-6 text-zinc-300">{selectedNode.detail}</p>
      </div>
    </div>
  );
}
