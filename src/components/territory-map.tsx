"use client";

import { CircleDot, Compass, Crosshair, Landmark, Shield, Swords } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { warMapNodes } from "@/lib/content";

type MapLayer = {
  label: string;
  icon: typeof Compass;
  nodes: string[];
  note: string;
};

const layers: MapLayer[] = [
  {
    label: "Claims",
    icon: Compass,
    nodes: ["Capital", "Outpost"],
    note: "Terras contíguas ao Nexus e postos avançados que projetam presença."
  },
  {
    label: "Nexus",
    icon: Landmark,
    nodes: ["Nexus"],
    note: "O castelo da facção: funda a capital, abre o painel e é o alvo do cerco."
  },
  {
    label: "Defesas",
    icon: Shield,
    nodes: ["Nexus", "Capital"],
    note: "Chunk Zero e claims protegem blocos; o Nexus concentra a defesa estrutural."
  },
  {
    label: "Guerra",
    icon: Swords,
    nodes: ["Guerra"],
    note: "Declarar guerra custa 5.000 IP e mira zerar o HP do Nexus rival."
  },
  {
    label: "Rotas",
    icon: Crosshair,
    nodes: ["Economia"],
    note: "Mercado, banco e tributo sustentam o império e financiam a guerra."
  }
];

export function TerritoryMap() {
  const [selected, setSelected] = useState(warMapNodes[0]);
  // Estado inicial coerente: camada "Nexus" ativa com o nó Nexus selecionado.
  const [activeLayer, setActiveLayer] = useState(
    () => layers.find((layer) => layer.label === "Nexus") ?? layers[0]
  );

  const layerNodes = useMemo(() => new Set(activeLayer.nodes), [activeLayer]);

  function selectLayer(layer: MapLayer) {
    setActiveLayer(layer);
    const primary = warMapNodes.find((node) => node.name === layer.nodes[0]);
    if (primary) {
      setSelected(primary);
    }
  }

  return (
    <div className="relative min-h-[520px] overflow-hidden rounded-md border border-white/10 bg-[#090806]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_52%_52%,rgba(201,150,67,0.2),transparent_18%),radial-gradient(circle_at_76%_28%,rgba(47,111,78,0.16),transparent_24%),linear-gradient(90deg,rgba(143,47,60,0.12),transparent_45%,rgba(47,111,78,0.14))]" />
      <div className="cartography-grid absolute inset-0 opacity-60" />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        role="img"
        aria-label="Mapa de guerra dos sistemas de território do Astrea"
      >
        <defs>
          <filter id="territory-glow">
            <feGaussianBlur stdDeviation="1.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="nexus-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F5F7FA" stopOpacity=".92" />
            <stop offset="46%" stopColor="#C99643" stopOpacity=".62" />
            <stop offset="100%" stopColor="#2F6F4E" stopOpacity=".05" />
          </radialGradient>
        </defs>
        <path
          d="M8 28 L31 20 L49 31 L69 22 L92 29 L92 48 L75 42 L58 49 L39 44 L22 52 L8 44 Z"
          fill="rgba(201,150,67,.12)"
          stroke="rgba(201,150,67,.24)"
          strokeWidth=".32"
        />
        <path
          d="M10 57 L28 48 L47 58 L62 52 L88 60 L91 79 L66 72 L48 80 L26 70 L9 76 Z"
          fill="rgba(31,95,76,.14)"
          stroke="rgba(31,95,76,.28)"
          strokeWidth=".32"
        />
        <polyline
          points="8,42 25,36 39,44 52,53 70,42 93,36"
          fill="none"
          stroke="rgba(248,193,74,.48)"
          strokeWidth=".42"
          strokeLinecap="square"
          strokeLinejoin="miter"
          opacity={activeLayer.label === "Rotas" ? 1 : 0.4}
        />
        <polyline
          points="11,78 28,68 42,70 52,53 66,58 91,76"
          fill="none"
          stroke="rgba(31,95,76,.56)"
          strokeWidth=".46"
          strokeLinecap="square"
          strokeLinejoin="miter"
          opacity={activeLayer.label === "Rotas" ? 1 : 0.4}
        />
        <polyline
          points="24,36 34,49 43,52 52,53 62,54 72,32"
          fill="none"
          stroke="rgba(244,234,210,.38)"
          strokeWidth=".38"
          strokeDasharray="1.2 1.4"
          opacity={activeLayer.label === "Rotas" ? 1 : 0.4}
        />
        <circle cx="52" cy="53" r="7.8" fill="url(#nexus-core)" opacity=".68" />
        {warMapNodes.map((node) => {
          const isActive = selected.name === node.name;
          const inLayer = layerNodes.has(node.name);
          const color = node.accent;

          return (
            <g
              key={node.name}
              filter="url(#territory-glow)"
              opacity={inLayer ? 1 : 0.32}
            >
              <circle
                cx={node.x}
                cy={node.y}
                r={isActive ? "8.6" : "5.4"}
                fill={color}
                opacity={isActive ? ".16" : ".08"}
              />
              <circle cx={node.x} cy={node.y} r={isActive ? "1.55" : "1.05"} fill={color} />
              <text
                x={node.x}
                y={node.y + 7}
                fill={color}
                textAnchor="middle"
                fontSize="2.6"
                fontWeight="700"
              >
                {node.name}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="absolute left-4 top-4 max-w-xs">
        <p className="text-[0.68rem] font-bold uppercase text-amber-200">
          Mapa do mod
        </p>
        <h3 className="display mt-1 text-3xl text-white">Nexus, claims e cerco</h3>
      </div>
      <div className="absolute right-4 top-4 grid gap-2">
        {layers.map((layer) => {
          const Icon = layer.icon;
          const active = activeLayer.label === layer.label;

          return (
            <button
              key={layer.label}
              className={`grid h-11 w-11 place-items-center rounded border transition ${
                active
                  ? "border-amber-300/60 bg-amber-300/12 text-amber-100"
                  : "border-white/10 bg-black/30 text-zinc-300 hover:border-amber-300/60 hover:text-amber-100"
              }`}
              aria-label={`Camada do mapa: ${layer.label}`}
              aria-pressed={active}
              onClick={() => selectLayer(layer)}
              type="button"
            >
              <Icon size={18} />
            </button>
          );
        })}
      </div>
      <div className="absolute bottom-4 left-4 right-4 grid gap-3 md:grid-cols-[1fr_0.8fr]">
        <div className="grid gap-2 sm:grid-cols-2">
          {warMapNodes.map((node) => (
            <motion.button
              key={node.name}
              type="button"
              className={`rounded border bg-black/42 p-3 text-left backdrop-blur transition ${
                selected.name === node.name
                  ? "border-amber-300/50 shadow-[0_0_28px_rgba(214,169,79,.12)]"
                  : "border-white/10 hover:border-amber-300/45"
              }`}
              style={
                selected.name === node.name
                  ? { borderColor: `${node.accent}80` }
                  : undefined
              }
              whileHover={{ y: -2 }}
              onClick={() => setSelected(node)}
            >
              <p className="text-[0.68rem] font-bold uppercase" style={{ color: node.accent }}>
                {node.role}
              </p>
              <p className="display mt-1 text-lg text-white">{node.name}</p>
            </motion.button>
          ))}
        </div>
        <div
          className="rounded border bg-black/52 p-4 backdrop-blur"
          style={{ borderColor: `${selected.accent}66` }}
        >
          <p className="flex items-center gap-2 text-[0.68rem] font-bold uppercase text-amber-200">
            <CircleDot size={13} />
            Camada: {activeLayer.label}
          </p>
          <h3 className="display mt-3 text-2xl">{selected.name}</h3>
          <p className="mt-2 text-sm leading-6 text-zinc-400">
            {selected.detail}
          </p>
          <p className="mt-3 border-t border-white/10 pt-3 text-xs leading-5 text-amber-100/70">
            {activeLayer.note}
          </p>
        </div>
      </div>
    </div>
  );
}
