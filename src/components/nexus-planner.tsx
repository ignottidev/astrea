"use client";

import { Banknote, Castle, Flag, Gem, Hammer, Scale, Shield, Swords } from "lucide-react";
import { useMemo, useState } from "react";
import {
  calculateClaimExpansion,
  calculateGoldUpkeep,
  calculateNexusStats,
  calculateP2PTransfer,
  calculateSiege,
  calculateVassalTribute,
  cleanNumber,
  nexusUpgradeRequirements,
  reinforcementTiers
} from "@/lib/calculators";

const formatNumber = new Intl.NumberFormat("pt-BR");

export function NexusPlanner() {
  const [level, setLevel] = useState(3);
  const [upgradeTarget, setUpgradeTarget] = useState(3);
  const [reinforcement, setReinforcement] = useState(0);
  const [tributeBase, setTributeBase] = useState(10000);
  const [transferBase, setTransferBase] = useState(10000);
  const [claimCount, setClaimCount] = useState(25);
  const [claimDistance, setClaimDistance] = useState(60);
  const [upkeepClaims, setUpkeepClaims] = useState(10);
  const [siegeAttackers, setSiegeAttackers] = useState(1);

  const selectedReinforcement = reinforcementTiers[reinforcement] ?? reinforcementTiers[0];
  const selectedUpgrade =
    nexusUpgradeRequirements.find((requirement) => requirement.targetLevel === upgradeTarget) ??
    nexusUpgradeRequirements[0];

  const calculations = useMemo(() => {
    return {
      claim: calculateClaimExpansion({
        totalClaims: claimCount,
        distanceBlocks: claimDistance
      }),
      nexus: calculateNexusStats(level, selectedReinforcement.multiplier),
      p2p: calculateP2PTransfer(transferBase),
      siege: calculateSiege({
        level,
        reinforcementMultiplier: selectedReinforcement.multiplier,
        attackers: siegeAttackers
      }),
      tribute: calculateVassalTribute(tributeBase),
      upkeep: calculateGoldUpkeep({
        claims: upkeepClaims,
        nexusLevel: level
      })
    };
  }, [
    claimCount,
    claimDistance,
    level,
    selectedReinforcement.multiplier,
    siegeAttackers,
    transferBase,
    tributeBase,
    upkeepClaims
  ]);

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
          <span>Nível do Nexus</span>
          <input
            max={5}
            min={1}
            onChange={(event) => setLevel(cleanNumber(Number(event.target.value)))}
            type="range"
            value={level}
          />
        </label>

        <div className="tool-segmented" role="group" aria-label="Reforço estrutural">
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
          <Output label="Nível" value={`L${calculations.nexus.level}`} detail={calculations.nexus.title} />
          <Output label="HP base" value={formatNumber.format(calculations.nexus.baseHp)} detail="500 x nível" />
          <Output label="HP com reforço" value={formatNumber.format(calculations.nexus.finalHp)} detail={selectedReinforcement.label} />
          <Output label="Cap de chunks" value={String(calculations.nexus.chunks)} detail="território máximo" />
        </div>
      </section>

      <section className="tool-panel motion-card">
        <div className="tool-panel-heading">
          <Gem size={22} />
          <div>
            <p>Progressão</p>
            <h2 className="display">Upgrade do Nexus</h2>
          </div>
        </div>

        <div className="tool-segmented" role="group" aria-label="Nível alvo do upgrade">
          {nexusUpgradeRequirements.map((requirement) => (
            <button
              key={requirement.targetLevel}
              className={upgradeTarget === requirement.targetLevel ? "is-active" : ""}
              onClick={() => setUpgradeTarget(requirement.targetLevel)}
              type="button"
            >
              L{requirement.targetLevel}
            </button>
          ))}
        </div>

        <div className="tool-output-grid">
          <Output label="Gold" value={formatNumber.format(selectedUpgrade.gold)} detail="banco da facção" />
          <Output label="Fama" value={formatNumber.format(selectedUpgrade.fame)} detail="IP vitalício" />
          <Output label="Claims" value={String(selectedUpgrade.minChunks)} detail="mínimo exigido" />
          <Output label="War wins" value={String(selectedUpgrade.warWins)} detail="vitórias formais" />
        </div>

        <div className="war-checklist">
          {selectedUpgrade.materials.map((material) => (
            <p key={material}>
              <Shield size={16} />
              {material}
            </p>
          ))}
        </div>
      </section>

      <section className="tool-panel motion-card">
        <div className="tool-panel-heading">
          <Hammer size={22} />
          <div>
            <p>Território</p>
            <h2 className="display">Claim e captura</h2>
          </div>
        </div>

        <label className="tool-control">
          <span>Total de claims</span>
          <input
            min={0}
            onChange={(event) => setClaimCount(cleanNumber(Number(event.target.value)))}
            step={1}
            type="number"
            value={claimCount}
          />
        </label>

        <label className="tool-control">
          <span>Distância do Nexus</span>
          <input
            min={0}
            onChange={(event) => setClaimDistance(cleanNumber(Number(event.target.value)))}
            step={5}
            type="number"
            value={claimDistance}
          />
        </label>

        <div className="tool-output-grid two">
          <Output label="Tempo" value={`${calculations.claim.captureSeconds}s`} detail="mínimo de 2s" />
          <Output label="Custo" value={formatNumber.format(calculations.claim.ipCost)} detail="IP por claim" />
        </div>
      </section>

      <section className="tool-panel motion-card">
        <div className="tool-panel-heading">
          <Flag size={22} />
          <div>
            <p>Banco</p>
            <h2 className="display">Upkeep diário</h2>
          </div>
        </div>

        <label className="tool-control">
          <span>Claims mantidas</span>
          <input
            min={0}
            onChange={(event) => setUpkeepClaims(cleanNumber(Number(event.target.value)))}
            step={1}
            type="number"
            value={upkeepClaims}
          />
        </label>

        <div className="tool-output-grid two">
          <Output label="Nexus" value={`L${calculations.nexus.level}`} detail="usa o nível selecionado" />
          <Output label="Gold/dia" value={formatNumber.format(calculations.upkeep)} detail="custo estimado" />
        </div>
      </section>

      <section className="tool-panel motion-card">
        <div className="tool-panel-heading">
          <Scale size={22} />
          <div>
            <p>Vassalagem</p>
            <h2 className="display">Tributo político</h2>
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
          <Output label="Tributo" value={formatNumber.format(calculations.tribute.tribute)} detail="20% ao suzerano" />
          <Output label="Saldo restante" value={formatNumber.format(calculations.tribute.remaining)} detail="depois do tributo" />
        </div>
      </section>

      <section className="tool-panel motion-card">
        <div className="tool-panel-heading">
          <Banknote size={22} />
          <div>
            <p>Economia</p>
            <h2 className="display">Transferência P2P</h2>
          </div>
        </div>

        <label className="tool-control">
          <span>Gold recebido pelo alvo</span>
          <input
            min={0}
            onChange={(event) => setTransferBase(cleanNumber(Number(event.target.value)))}
            step={500}
            type="number"
            value={transferBase}
          />
        </label>

        <div className="tool-output-grid">
          <Output label="Taxa" value={formatNumber.format(calculations.p2p.fee)} detail="5% queimado" />
          <Output label="Recebido" value={formatNumber.format(calculations.p2p.received)} detail={`envios: ${calculations.p2p.transfersNeeded}`} />
          <Output label="Total debitado" value={formatNumber.format(calculations.p2p.totalDebited)} detail="valor + taxa" />
        </div>
      </section>

      <section className="tool-panel motion-card">
        <div className="tool-panel-heading">
          <Swords size={22} />
          <div>
            <p>Cerco</p>
            <h2 className="display">Ataque ao Nexus</h2>
          </div>
        </div>

        <label className="tool-control">
          <span>Atacantes batendo</span>
          <input
            min={1}
            onChange={(event) => setSiegeAttackers(cleanNumber(Number(event.target.value)))}
            step={1}
            type="number"
            value={siegeAttackers}
          />
        </label>

        <div className="tool-output-grid">
          <Output label="HP alvo" value={formatNumber.format(calculations.siege.finalHp)} detail="com reforço" />
          <Output label="Hits" value={formatNumber.format(calculations.siege.hitsNeeded)} detail="10 dano por hit" />
          <Output label="Atacantes" value={String(calculations.siege.attackerCount)} detail="2s por jogador" />
          <Output label="Tempo" value={formatDuration(calculations.siege.seconds)} detail="estimativa bruta" />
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
          <p><Shield size={16} /> Pelo menos um líder/oficial inimigo online.</p>
          <p><Shield size={16} /> Grace de 60 segundos antes do conflito.</p>
          <p><Shield size={16} /> Derrota gera 3h de pilhagem e 7d de vassalagem.</p>
        </div>
      </section>
    </div>
  );
}

function formatDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  if (minutes === 0) {
    return `${remainingSeconds}s`;
  }

  return `${minutes}m ${remainingSeconds}s`;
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
