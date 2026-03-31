"use client";

import { useState, useMemo } from "react";
import { pipelineStages } from "@/data/mockData";
import type { PipelineStage, Deal } from "@/data/mockData";
import {
  PlusIcon,
  MoreIcon,
  ChartIcon,
  UserIcon,
  ClockIcon,
} from "@/components/Icons";

// ── Helpers ──────────────────────────────────────────────────────────────────

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

function formatDate(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Ahora";
  if (mins < 60) return `Hace ${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `Hace ${hrs}h`;
  const days = Math.floor(hrs / 24);
  return `Hace ${days}d`;
}

// ── Stats computation ────────────────────────────────────────────────────────

function computeStats(stages: PipelineStage[]) {
  const allDeals = stages.flatMap((s) => s.deals);
  const totalDeals = allDeals.length;
  const totalValue = allDeals.reduce((sum, d) => sum + d.value, 0);
  const avgProbability =
    totalDeals > 0
      ? Math.round(allDeals.reduce((sum, d) => sum + d.probability, 0) / totalDeals)
      : 0;
  const wonDeals =
    stages.find((s) => s.name === "Cerrado Ganado")?.deals.length ?? 0;

  return { totalDeals, totalValue, avgProbability, wonDeals };
}

// ── Stage color helpers (inline style since colors are dynamic hex) ──────────

function stageBgLight(hex: string): string {
  return `${hex}18`;
}

function stageBadgeClasses(hex: string) {
  // Return inline styles for the badge background
  return { backgroundColor: `${hex}20`, color: hex };
}

// ── Component ────────────────────────────────────────────────────────────────

export default function PipelinePage() {
  const [view, setView] = useState<"kanban" | "list">("kanban");

  const stats = useMemo(() => computeStats(pipelineStages), []);

  const allDeals = useMemo(
    () =>
      pipelineStages.flatMap((stage) =>
        stage.deals.map((deal) => ({ ...deal, stageName: stage.name, stageColor: stage.color }))
      ),
    []
  );

  return (
    <div className="p-6 space-y-6">
      {/* ── Page Header ─────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl gradient-text">Pipeline de Ventas</h1>
          <p className="text-gray-500 text-sm mt-1">
            Valor total del pipeline:{" "}
            <span className="font-semibold text-gray-700">
              {formatCurrency(stats.totalValue)}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* View Toggle */}
          <div className="flex items-center bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
            <button
              onClick={() => setView("kanban")}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                view === "kanban"
                  ? "bg-navy-500 text-white"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
              style={view === "kanban" ? { backgroundColor: "#0B1437" } : {}}
            >
              Kanban
            </button>
            <button
              onClick={() => setView("list")}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                view === "list"
                  ? "bg-navy-500 text-white"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
              style={view === "list" ? { backgroundColor: "#0B1437" } : {}}
            >
              Lista
            </button>
          </div>

          {/* New Deal */}
          <button className="btn-gradient gap-2 !py-2 !px-4 text-sm">
            <PlusIcon className="w-4 h-4" />
            Nuevo Deal
          </button>
        </div>
      </div>

      {/* ── Stats Row ───────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Deals"
          value={String(stats.totalDeals)}
          icon={<ChartIcon className="w-5 h-5 text-indigo-500" />}
          accent="bg-indigo-50 border-indigo-100"
        />
        <StatCard
          label="Valor Total"
          value={formatCurrency(stats.totalValue)}
          icon={<ChartIcon className="w-5 h-5 text-emerald-500" />}
          accent="bg-emerald-50 border-emerald-100"
        />
        <StatCard
          label="Prob. Promedio"
          value={`${stats.avgProbability}%`}
          icon={<ChartIcon className="w-5 h-5 text-amber-500" />}
          accent="bg-amber-50 border-amber-100"
        />
        <StatCard
          label="Deals Ganados"
          value={String(stats.wonDeals)}
          icon={<ChartIcon className="w-5 h-5 text-green-500" />}
          accent="bg-green-50 border-green-100"
        />
      </div>

      {/* ── Board ───────────────────────────────────────────────────────── */}
      {view === "kanban" ? (
        <KanbanBoard stages={pipelineStages} />
      ) : (
        <ListView deals={allDeals} />
      )}
    </div>
  );
}

// ── Stat Card ────────────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  icon,
  accent,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  accent: string;
}) {
  return (
    <div className={`card !p-4 flex items-center gap-4 ${accent}`}>
      <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center bg-white shadow-sm">
        {icon}
      </div>
      <div>
        <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">
          {label}
        </p>
        <p className="text-lg font-bold text-gray-800">{value}</p>
      </div>
    </div>
  );
}

// ── Kanban Board ─────────────────────────────────────────────────────────────

function KanbanBoard({ stages }: { stages: PipelineStage[] }) {
  return (
    <div className="overflow-x-auto pb-4 -mx-6 px-6">
      <div className="flex gap-4" style={{ minWidth: `${stages.length * 300}px` }}>
        {stages.map((stage) => (
          <KanbanColumn key={stage.id} stage={stage} />
        ))}
      </div>
    </div>
  );
}

function KanbanColumn({ stage }: { stage: PipelineStage }) {
  const stageTotal = stage.deals.reduce((s, d) => s + d.value, 0);

  return (
    <div className="flex-1 min-w-[280px] max-w-[340px] flex flex-col">
      {/* Column Header */}
      <div
        className="bg-white rounded-t-xl border border-gray-100 px-4 py-3 shadow-sm"
        style={{ borderTopWidth: "3px", borderTopColor: stage.color }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-gray-800">{stage.name}</h3>
            <span
              className="text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
              style={stageBadgeClasses(stage.color)}
            >
              {stage.deals.length}
            </span>
          </div>
          <span className="text-xs text-gray-400 font-medium">
            {formatCurrency(stageTotal)}
          </span>
        </div>
      </div>

      {/* Deal Cards */}
      <div
        className="flex-1 bg-gray-50/70 border-x border-gray-100 px-3 py-2 space-y-2 overflow-y-auto"
        style={{ maxHeight: "calc(100vh - 360px)", minHeight: "200px" }}
      >
        {stage.deals.map((deal) => (
          <DealCard key={deal.id} deal={deal} stageColor={stage.color} />
        ))}
      </div>

      {/* Add Deal Footer */}
      <div className="bg-white rounded-b-xl border border-gray-100 border-t-0 px-4 py-2 shadow-sm">
        <button className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-600 transition-colors w-full justify-center py-1">
          <PlusIcon className="w-3.5 h-3.5" />
          Agregar Deal
        </button>
      </div>
    </div>
  );
}

function DealCard({ deal, stageColor }: { deal: Deal; stageColor: string }) {
  return (
    <div className="bg-white rounded-lg border border-gray-100 p-3 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
      {/* Top row: name & menu */}
      <div className="flex items-start justify-between mb-2">
        <p className="text-sm font-semibold text-gray-800 leading-tight">
          {deal.contactName}
        </p>
        <button className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded hover:bg-gray-100">
          <MoreIcon className="w-4 h-4 text-gray-400" />
        </button>
      </div>

      {/* Value */}
      <p className="text-base font-bold text-gray-900 mb-2">
        {formatCurrency(deal.value)}
      </p>

      {/* Probability bar */}
      <div className="mb-2">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[11px] text-gray-400">Probabilidad</span>
          <span className="text-[11px] font-semibold" style={{ color: stageColor }}>
            {deal.probability}%
          </span>
        </div>
        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${deal.probability}%`,
              backgroundColor: stageColor,
            }}
          />
        </div>
      </div>

      {/* Footer: assigned & date */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-50">
        <div className="flex items-center gap-1 text-[11px] text-gray-400">
          <UserIcon className="w-3 h-3" />
          <span>{deal.assignedTo}</span>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-gray-400">
          <ClockIcon className="w-3 h-3" />
          <span>{formatDate(deal.lastActivity)}</span>
        </div>
      </div>
    </div>
  );
}

// ── List View ────────────────────────────────────────────────────────────────

interface DealWithStage extends Deal {
  stageName: string;
  stageColor: string;
}

function ListView({ deals }: { deals: DealWithStage[] }) {
  return (
    <div className="card !p-0 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/80">
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700 transition-colors">
                Contacto
              </th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700 transition-colors">
                Etapa
              </th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700 transition-colors">
                Valor
              </th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700 transition-colors">
                Probabilidad
              </th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700 transition-colors">
                Asignado a
              </th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700 transition-colors">
                Actividad
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {deals.map((deal) => (
              <tr
                key={deal.id}
                className="hover:bg-gray-50/60 transition-colors cursor-pointer"
              >
                <td className="px-5 py-3">
                  <span className="font-semibold text-gray-800">
                    {deal.contactName}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <span
                    className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={stageBadgeClasses(deal.stageColor)}
                  >
                    {deal.stageName}
                  </span>
                </td>
                <td className="px-5 py-3 font-bold text-gray-800">
                  {formatCurrency(deal.value)}
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${deal.probability}%`,
                          backgroundColor: deal.stageColor,
                        }}
                      />
                    </div>
                    <span className="text-xs font-medium text-gray-600">
                      {deal.probability}%
                    </span>
                  </div>
                </td>
                <td className="px-5 py-3 text-gray-600">{deal.assignedTo}</td>
                <td className="px-5 py-3 text-gray-400 text-xs">
                  {formatDate(deal.lastActivity)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
