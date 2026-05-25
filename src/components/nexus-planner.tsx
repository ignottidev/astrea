"use client";

import { Banknote, Castle, Scale, Shield, Swords } from "lucide-react";
import { useMemo, useState } from "react";

const nexusStats = [
  { level: 1, title: "Fundacao", chunks: 9 },
  { level: 2, title: "Vilarejo", chunks: 25 },
  { level: 3, title: "Cidade", chunks: 49 },
  { level: 4, title: "Bastiao", chunks: 81 },
  { level: 5, title: "Imperio", chunks: 121 }
];

const reinforcementTiers = [
  { label: "Sem reforco", multiplier: 1 },
  { label: "T1 x1,2", multiplier: 1.2 },
  { label: "T2 x1,4", multiplier: 1.4 },
  { label: "T3 x1,6", multiplier: 1.6 }
];

const formatNumber = new Intl.NumberFormat("pt-BR");

function cleanNumber(value: number) {
  return Number.isFinite(value) ? Math.max(0, value) : 0;
}

export function NexusPlanner() {
  const [level, setLevel] = useState(3);
  const [reinforcement, setReinforcement] = useState(0);
  const [tributeBase, setTributeBase] = useState(10000);
  const [transferBase, setTransferBase] = useState(10000);

  const selectedLevel = nexusStats[level - 1] ?? nexusStats[0];
  const selectedReinforcement = reinforcementTiers[reinforcement] ?? reinforcementTiers[0];

  const calculations = useMemo(() => {
    const baseHp = level * 500;
    const finalHp = Math.round(baseHp * selectedReinforcement.multiplier);
    const tribute = Math.round(cleanNumber(tributeBase) * 0.2);
    const tributeRemaining = cleanNumber(tributeBase) - tribute;
    const p2pFee = Math.round(cleanNumber(transferBase) * 0.05);
    const p2pReceived = cleanNumber(transferBase) - p2pFee;

    return {
      baseHp,
      finalHp,
      tribute,
      tributeRemaining,
      p2pFee,
      p2pReceived
    };
  }, [level, selectedReinforcement.multiplier, transferBase, tributeBase]);

  return (
    <div className="tool-workbench">
      <section className="tool-panel motion-card">
        <div className="tool-panel-heading">
          <Castle size={22} />
          <div>
            <p>Nexus</p>
            <h2 className="display">Planejador de capital</h2>
          </div>
        </div>

        <label className="tool-control">
          <span>Nivel do Nexus</span>
          <input
            max={5}
            min={1}
            onChange={(event) => setLevel(cleanNumber(Number(event.target.value)))}
            type="range"
            value={level}
          />
        </label>

        <div className="tool-segmented" role="group" aria-label="Reforco estrutural">
          {reinforcementTiers.map((tier, index) => (
            <button
              key={tier.label}
              className={reinforcement === index ? "is-active" : ""}
              onClick={() => setReinforcement(index)}
              type="button"
            >
              {tier.label}
            </button>
          ))}
        </div>

        <div className="tool-output-grid">
          <Output label="Nivel" value={`L${selectedLevel.level}`} detail={selectedLevel.title} />
          <Output label="HP base" value={formatNumber.format(calculations.baseHp)} detail="500 x nivel" />
          <Output label="HP com reforco" value={formatNumber.format(calculations.finalHp)} detail={selectedReinforcement.label} />
          <Output label="Cap de chunks" value={String(selectedLevel.chunks)} detail="territorio maximo" />
        </div>
      </section>

      <section className="tool-panel motion-card">
        <div className="tool-panel-heading">
          <Scale size={22} />
          <div>
            <p>Vassalagem</p>
            <h2 className="display">Tributo politico</h2>
          </div>
        </div>

        <label className="tool-control">
          <span>Gold base</span>
          <input
            min={0}
            onChange={(event) => setTributeBase(cleanNumber(Number(event.target.value)))}
            step={500}
            type="number"
            value={tributeBase}
          />
        </label>

        <div className="tool-output-grid two">
          <Output label="Tributo" value={formatNumber.format(calculations.tribute)} detail="20% ao suzerano" />
          <Output label="Saldo restante" value={formatNumber.format(calculations.tributeRemaining)} detail="depois do tributo" />
        </div>
      </section>

      <section className="tool-panel motion-card">
        <div className="tool-panel-heading">
          <Banknote size={22} />
          <div>
            <p>Economia</p>
            <h2 className="display">Transferencia P2P</h2>
          </div>
        </div>

        <label className="tool-control">
          <span>Gold enviado</span>
          <input
            min={0}
            onChange={(event) => setTransferBase(cleanNumber(Number(event.target.value)))}
            step={500}
            type="number"
            value={transferBase}
          />
        </label>

        <div className="tool-output-grid two">
          <Output label="Taxa" value={formatNumber.format(calculations.p2pFee)} detail="5% queimado" />
          <Output label="Recebido" value={formatNumber.format(calculations.p2pReceived)} detail="limite por envio: 10.000" />
        </div>
      </section>

      <section className="tool-panel tool-panel-war motion-card">
        <div className="tool-panel-heading">
          <Swords size={22} />
          <div>
            <p>Guerra formal</p>
            <h2 className="display">Antes de declarar</h2>
          </div>
        </div>

        <div className="war-checklist">
          <p><Shield size={16} /> 5.000 IP pagos ao confirmar guerra.</p>
          <p><Shield size={16} /> Pelo menos um lider/oficial inimigo online.</p>
          <p><Shield size={16} /> Grace de 60 segundos antes do conflito.</p>
          <p><Shield size={16} /> Derrota gera 3h de pilhagem e 7d de vassalagem.</p>
        </div>
      </section>
    </div>
  );
}

function Output({
  label,
  value,
  detail
}: {
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="tool-output">
      <p>{label}</p>
      <strong>{value}</strong>
      <span>{detail}</span>
    </div>
  );
}
