"use client";

import { useState } from "react";
import {
  CampaignIcon,
  PlusIcon,
  EditIcon,
  MoreIcon,
  SendIcon,
  CheckIcon,
  ClockIcon,
  ChartIcon,
  TagIcon,
} from "@/components/Icons";
import { campaigns, templates } from "@/data/mockData";
import type { Campaign, Template } from "@/data/mockData";

// ---------------------------------------------------------------------------
// Filter types
// ---------------------------------------------------------------------------
type FilterTab = "all" | "active" | "scheduled" | "completed" | "draft";

const filterTabs: { key: FilterTab; label: string }[] = [
  { key: "all", label: "Todos" },
  { key: "active", label: "Activas" },
  { key: "scheduled", label: "Programadas" },
  { key: "completed", label: "Completadas" },
  { key: "draft", label: "Borrador" },
];

// ---------------------------------------------------------------------------
// Status helpers
// ---------------------------------------------------------------------------
const statusConfig: Record<
  Campaign["status"],
  { label: string; bg: string; text: string; dot: string }
> = {
  active: {
    label: "Activa",
    bg: "bg-green-50",
    text: "text-green-700",
    dot: "bg-green-500",
  },
  scheduled: {
    label: "Programada",
    bg: "bg-blue-50",
    text: "text-blue-700",
    dot: "bg-blue-500",
  },
  completed: {
    label: "Completada",
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    dot: "bg-emerald-500",
  },
  draft: {
    label: "Borrador",
    bg: "bg-gray-50",
    text: "text-gray-600",
    dot: "bg-gray-400",
  },
  paused: {
    label: "Pausada",
    bg: "bg-orange-50",
    text: "text-orange-700",
    dot: "bg-orange-500",
  },
};

const templateStatusConfig: Record<
  Template["status"],
  { label: string; bg: string; text: string }
> = {
  approved: { label: "Aprobada", bg: "bg-green-50", text: "text-green-700" },
  pending: { label: "Pendiente", bg: "bg-yellow-50", text: "text-yellow-700" },
  rejected: { label: "Rechazada", bg: "bg-red-50", text: "text-red-700" },
};

const categoryConfig: Record<
  Template["category"],
  { label: string; bg: string; text: string }
> = {
  marketing: {
    label: "Marketing",
    bg: "bg-purple-50",
    text: "text-purple-700",
  },
  utility: { label: "Utilidad", bg: "bg-sky-50", text: "text-sky-700" },
  authentication: {
    label: "Autenticación",
    bg: "bg-amber-50",
    text: "text-amber-700",
  },
};

// ---------------------------------------------------------------------------
// Computed stats
// ---------------------------------------------------------------------------
const activeCampaigns = campaigns.filter((c) => c.status === "active").length;
const totalSent = campaigns.reduce((sum, c) => sum + c.sentCount, 0);
const totalRead = campaigns.reduce((sum, c) => sum + c.readCount, 0);
const avgReadRate =
  totalSent > 0 ? ((totalRead / totalSent) * 100).toFixed(1) : "0";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("es-MX", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatNumber(n: number) {
  return n.toLocaleString("es-MX");
}

function ProgressBar({
  value,
  max,
  color,
}: {
  value: number;
  max: number;
  color: string;
}) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <div className="flex items-center gap-2 min-w-0">
      <div className="flex-1 h-1.5 rounded-full bg-gray-100 overflow-hidden">
        <div
          className={`h-full rounded-full ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-xs text-gray-500 w-9 text-right flex-shrink-0">
        {pct}%
      </span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page component
// ---------------------------------------------------------------------------
export default function CampaignsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");

  const filteredCampaigns =
    activeFilter === "all"
      ? campaigns
      : campaigns.filter((c) => c.status === activeFilter);

  return (
    <div className="p-6 space-y-8">
      {/* ---------------------------------------------------------------- */}
      {/*  PAGE HEADER                                                      */}
      {/* ---------------------------------------------------------------- */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl gradient-text">Campañas</h1>
        <button className="btn-gradient gap-2 text-sm px-5 py-2.5">
          <PlusIcon className="w-4 h-4" />
          Nueva Campaña
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2">
        {filterTabs.map((tab) => {
          const isActive = activeFilter === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-[#0B1437] text-white shadow-md"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ---------------------------------------------------------------- */}
      {/*  KPI CARDS                                                        */}
      {/* ---------------------------------------------------------------- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Campaigns */}
        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0B1437] to-[#1E3456] flex items-center justify-center text-white flex-shrink-0">
            <CampaignIcon className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Total Campañas</p>
            <p className="text-2xl font-bold text-[#0B1437]">42</p>
          </div>
        </div>

        {/* Active */}
        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white flex-shrink-0">
            <CheckIcon className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Activas</p>
            <p className="text-2xl font-bold text-[#0B1437]">
              {activeCampaigns}
            </p>
          </div>
        </div>

        {/* Messages Sent */}
        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#25D366] to-[#128C7E] flex items-center justify-center text-white flex-shrink-0">
            <SendIcon className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">
              Mensajes Enviados
            </p>
            <p className="text-2xl font-bold text-[#0B1437]">
              {formatNumber(totalSent)}
            </p>
          </div>
        </div>

        {/* Avg. Read Rate */}
        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white flex-shrink-0">
            <ChartIcon className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">
              Tasa de Lectura
            </p>
            <p className="text-2xl font-bold text-[#0B1437]">{avgReadRate}%</p>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/*  CAMPAIGNS TABLE (desktop) / CARD LIST (mobile)                   */}
      {/* ---------------------------------------------------------------- */}
      <div className="card !p-0 overflow-hidden">
        {/* Table header - desktop */}
        <div className="hidden lg:grid lg:grid-cols-[2fr_1.2fr_1fr_2.5fr_1fr_0.6fr] gap-4 px-6 py-3 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          <span>Campaña</span>
          <span>Plantilla</span>
          <span>Estado</span>
          <span>Métricas</span>
          <span>Fecha</span>
          <span className="text-right">Acciones</span>
        </div>

        {filteredCampaigns.length === 0 && (
          <div className="px-6 py-12 text-center text-gray-400">
            <CampaignIcon className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p className="text-sm font-medium">
              No hay campañas con este filtro
            </p>
          </div>
        )}

        {filteredCampaigns.map((campaign, idx) => {
          const status = statusConfig[campaign.status];
          const isLast = idx === filteredCampaigns.length - 1;

          return (
            <div key={campaign.id}>
              {/* DESKTOP ROW */}
              <div
                className={`hidden lg:grid lg:grid-cols-[2fr_1.2fr_1fr_2.5fr_1fr_0.6fr] gap-4 items-center px-6 py-4 hover:bg-gray-50/70 transition-colors ${
                  !isLast ? "border-b border-gray-50" : ""
                }`}
              >
                {/* Campaign name */}
                <div>
                  <p className="font-semibold text-[#0B1437] text-sm leading-snug">
                    {campaign.name}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {campaign.id}
                  </p>
                </div>

                {/* Template */}
                <div>
                  <span className="text-sm text-gray-600 font-mono text-xs bg-gray-50 px-2 py-1 rounded">
                    {campaign.template}
                  </span>
                </div>

                {/* Status badge */}
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${status.bg} ${status.text}`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${status.dot}`}
                    />
                    {status.label}
                  </span>
                </div>

                {/* Metrics */}
                <div className="space-y-1.5">
                  <div className="grid grid-cols-4 gap-3 text-xs">
                    <div>
                      <span className="text-gray-400">Env.</span>
                      <p className="font-semibold text-[#0B1437]">
                        {formatNumber(campaign.sentCount)}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-400">Entreg.</span>
                      <p className="font-semibold text-[#0B1437]">
                        {formatNumber(campaign.deliveredCount)}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-400">Leídos</span>
                      <p className="font-semibold text-[#0B1437]">
                        {formatNumber(campaign.readCount)}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-400">Resp.</span>
                      <p className="font-semibold text-[#0B1437]">
                        {formatNumber(campaign.replyCount)}
                      </p>
                    </div>
                  </div>
                  {campaign.sentCount > 0 && (
                    <div className="grid grid-cols-3 gap-3">
                      <ProgressBar
                        value={campaign.deliveredCount}
                        max={campaign.sentCount}
                        color="bg-blue-400"
                      />
                      <ProgressBar
                        value={campaign.readCount}
                        max={campaign.sentCount}
                        color="bg-[#25D366]"
                      />
                      <ProgressBar
                        value={campaign.replyCount}
                        max={campaign.sentCount}
                        color="bg-purple-400"
                      />
                    </div>
                  )}
                </div>

                {/* Date */}
                <div className="text-sm text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <ClockIcon className="w-3.5 h-3.5 text-gray-400" />
                    {formatDate(campaign.scheduledDate)}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-end gap-1">
                  <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-[#0B1437] transition-colors">
                    <EditIcon className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-[#0B1437] transition-colors">
                    <MoreIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* MOBILE CARD */}
              <div
                className={`lg:hidden p-4 ${
                  !isLast ? "border-b border-gray-100" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-[#0B1437] text-sm truncate">
                      {campaign.name}
                    </p>
                    <span className="text-xs font-mono text-gray-400 bg-gray-50 px-2 py-0.5 rounded mt-1 inline-block">
                      {campaign.template}
                    </span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full flex-shrink-0 ${status.bg} ${status.text}`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${status.dot}`}
                    />
                    {status.label}
                  </span>
                </div>

                {/* Mobile metrics */}
                <div className="grid grid-cols-4 gap-2 text-xs mb-3">
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <p className="text-gray-400 mb-0.5">Env.</p>
                    <p className="font-semibold text-[#0B1437]">
                      {formatNumber(campaign.sentCount)}
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <p className="text-gray-400 mb-0.5">Entreg.</p>
                    <p className="font-semibold text-[#0B1437]">
                      {formatNumber(campaign.deliveredCount)}
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <p className="text-gray-400 mb-0.5">Leídos</p>
                    <p className="font-semibold text-[#0B1437]">
                      {formatNumber(campaign.readCount)}
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <p className="text-gray-400 mb-0.5">Resp.</p>
                    <p className="font-semibold text-[#0B1437]">
                      {formatNumber(campaign.replyCount)}
                    </p>
                  </div>
                </div>

                {campaign.sentCount > 0 && (
                  <div className="space-y-1 mb-3">
                    <ProgressBar
                      value={campaign.deliveredCount}
                      max={campaign.sentCount}
                      color="bg-blue-400"
                    />
                    <ProgressBar
                      value={campaign.readCount}
                      max={campaign.sentCount}
                      color="bg-[#25D366]"
                    />
                    <ProgressBar
                      value={campaign.replyCount}
                      max={campaign.sentCount}
                      color="bg-purple-400"
                    />
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <ClockIcon className="w-3.5 h-3.5 text-gray-400" />
                    {formatDate(campaign.scheduledDate)}
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-[#0B1437] transition-colors">
                      <EditIcon className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-[#0B1437] transition-colors">
                      <MoreIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ---------------------------------------------------------------- */}
      {/*  TEMPLATES SECTION                                                */}
      {/* ---------------------------------------------------------------- */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-xl font-bold text-[#0B1437]">
            Plantillas de Mensajes
          </h2>
          <button className="btn-gradient-navy gap-2 text-sm px-5 py-2.5">
            <PlusIcon className="w-4 h-4" />
            Crear Plantilla
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {templates.map((tpl) => {
            const catCfg = categoryConfig[tpl.category];
            const stsCfg = templateStatusConfig[tpl.status];

            return (
              <div
                key={tpl.id}
                className="card flex flex-col justify-between gap-4 hover:border-[#25D366]/20"
              >
                {/* Top */}
                <div>
                  {/* Name + badges */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <h3 className="text-sm font-bold text-[#0B1437] break-all leading-snug">
                      {tpl.name}
                    </h3>
                    <span
                      className={`inline-flex items-center text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${stsCfg.bg} ${stsCfg.text}`}
                    >
                      {stsCfg.label}
                    </span>
                  </div>

                  {/* Category + language */}
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${catCfg.bg} ${catCfg.text}`}
                    >
                      <TagIcon className="w-3 h-3" />
                      {catCfg.label}
                    </span>
                    <span className="inline-flex items-center text-[10px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
                      {tpl.language}
                    </span>
                  </div>

                  {/* Content preview */}
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-3 bg-gray-50 rounded-lg p-3 border border-gray-100">
                    {tpl.content}
                  </p>
                </div>

                {/* Variables */}
                <div>
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                    Variables
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {tpl.variables.map((v) => (
                      <span
                        key={v}
                        className="text-[11px] font-mono bg-[#0B1437]/5 text-[#0B1437] px-2 py-0.5 rounded"
                      >
                        {`{{${v}}}`}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
