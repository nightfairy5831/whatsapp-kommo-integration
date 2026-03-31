"use client";

import { useState } from "react";
import { integrationStatus, auditItems } from "@/data/mockData";
import type { AuditItem } from "@/data/mockData";
import {
  WhatsAppIcon,
  ZapIcon,
  LinkIcon,
  CheckIcon,
  CloseIcon,
  ClockIcon,
  ShieldIcon,
  BellIcon,
  SettingsIcon,
  EditIcon,
} from "@/components/Icons";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function AuditStatusIcon({ status }: { status: AuditItem["status"] }) {
  if (status === "ok") {
    return (
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100">
        <CheckIcon className="w-4 h-4 text-green-600" />
      </div>
    );
  }
  if (status === "warning") {
    return (
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-yellow-100">
        <ShieldIcon className="w-4 h-4 text-yellow-600" />
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-red-100">
      <CloseIcon className="w-4 h-4 text-red-600" />
    </div>
  );
}

function healthScore(items: AuditItem[]): number {
  const weights: Record<AuditItem["status"], number> = { ok: 100, warning: 50, error: 0 };
  const total = items.reduce((acc, i) => acc + weights[i.status], 0);
  return Math.round(total / items.length);
}

/* ------------------------------------------------------------------ */
/* Toggle Component                                                    */
/* ------------------------------------------------------------------ */

function Toggle({
  enabled,
  onToggle,
}: {
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none ${
        enabled ? "bg-green-500" : "bg-gray-300"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${
          enabled ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

/* ================================================================== */
/* Settings Page                                                       */
/* ================================================================== */

export default function SettingsPage() {
  /* ── notification toggles ──────────────────────────────────── */
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(true);
  const [waNotif, setWaNotif] = useState(false);
  const [autoAssign, setAutoAssign] = useState(true);

  /* ── api key visibility ────────────────────────────────────── */
  const [showApiKey, setShowApiKey] = useState(false);
  const maskedKey = "sk-••••••••••••••••••••••••3f7a";
  const realKey = "sk-ais-prod-8x7k2m4n9p1q5r3t6u8w0y2a3f7a";

  /* ── audit score ───────────────────────────────────────────── */
  const score = healthScore(auditItems);
  const scoreColor =
    score >= 80 ? "text-green-600" : score >= 60 ? "text-yellow-600" : "text-red-600";
  const scoreBg =
    score >= 80 ? "bg-green-100" : score >= 60 ? "bg-yellow-100" : "bg-red-100";

  return (
    <div className="p-6 space-y-8">
      {/* ── Header ──────────────────────────────────────────────── */}
      <h1 className="gradient-text text-3xl">Configuracion</h1>

      {/* ── Integration Cards ───────────────────────────────────── */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Integraciones</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* ─── Card 1: WhatsApp Business API ──────────────────── */}
          <div className="card flex flex-col gap-4">
            {/* header */}
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-green-100 text-green-600">
                <WhatsAppIcon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900">WhatsApp Business API</p>
                <p className="text-xs text-gray-500">WABA</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-green-100 text-green-700">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                Conectado
              </span>
            </div>

            {/* details */}
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Numero de Telefono</span>
                <span className="font-medium text-gray-900">+52 55 1234 5678</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Quality Rating</span>
                <span className="font-medium text-green-600">High</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Limite de Mensajes</span>
                <span className="font-medium text-gray-900">10,000/dia</span>
              </div>
              <div>
                <label className="block text-gray-500 mb-1 text-xs">Business Manager ID</label>
                <input
                  type="text"
                  readOnly
                  value="BM-1847293650183"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-700 font-mono"
                />
              </div>
            </div>

            {/* actions */}
            <div className="flex gap-2 mt-auto pt-2">
              <button className="flex-1 px-4 py-2 text-sm font-medium rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors">
                Reconectar
              </button>
              <button className="flex-1 btn-gradient !py-2 text-sm">
                Configurar
              </button>
            </div>
          </div>

          {/* ─── Card 2: AiSensy ────────────────────────────────── */}
          <div className="card flex flex-col gap-4">
            {/* header */}
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-blue-100 text-blue-600">
                <ZapIcon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900">AiSensy</p>
                <p className="text-xs text-gray-500">BSP</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-green-100 text-green-700">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                Conectado
              </span>
            </div>

            {/* details */}
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Plan</span>
                <span className="font-medium text-gray-900">Professional</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Templates Aprobados</span>
                <span className="font-medium text-green-600">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Templates Pendientes</span>
                <span className="font-medium text-yellow-600">3</span>
              </div>
              <div>
                <label className="block text-gray-500 mb-1 text-xs">API Key</label>
                <div className="relative">
                  <input
                    type="text"
                    readOnly
                    value={showApiKey ? realKey : maskedKey}
                    className="w-full px-3 py-2 pr-16 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-700 font-mono"
                  />
                  <button
                    onClick={() => setShowApiKey(!showApiKey)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-medium text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    {showApiKey ? "Ocultar" : "Mostrar"}
                  </button>
                </div>
              </div>
            </div>

            {/* actions */}
            <div className="flex gap-2 mt-auto pt-2">
              <button className="flex-1 px-4 py-2 text-sm font-medium rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors">
                Gestionar Templates
              </button>
              <button className="flex-1 btn-gradient !py-2 text-sm">
                Configurar
              </button>
            </div>
          </div>

          {/* ─── Card 3: Kommo CRM ──────────────────────────────── */}
          <div className="card flex flex-col gap-4">
            {/* header */}
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-purple-100 text-purple-600">
                <LinkIcon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900">Kommo CRM</p>
                <p className="text-xs text-gray-500">CRM</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-green-100 text-green-700">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                Conectado
              </span>
            </div>

            {/* details */}
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Pipeline</span>
                <span className="font-medium text-gray-900">Ventas WhatsApp</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Total Contactos</span>
                <span className="font-medium text-gray-900">2,847</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Ultima Sincronizacion</span>
                <span className="font-medium text-gray-900">Hace 5 minutos</span>
              </div>
              <div>
                <label className="block text-gray-500 mb-1 text-xs">Webhook URL</label>
                <input
                  type="text"
                  readOnly
                  value="https://api.whatsconnect.mx/webhooks/kommo"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-700 font-mono truncate"
                />
              </div>
            </div>

            {/* actions */}
            <div className="flex gap-2 mt-auto pt-2">
              <button className="flex-1 px-4 py-2 text-sm font-medium rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors">
                Sincronizar
              </button>
              <button className="flex-1 btn-gradient !py-2 text-sm">
                Configurar
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── General Settings ────────────────────────────────────── */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Configuracion General</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Notification Preferences */}
          <div className="card">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-orange-100 text-orange-600">
                <BellIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Preferencias de Notificacion</p>
                <p className="text-xs text-gray-500">Configura como recibir alertas</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-700">Notificaciones por Email</p>
                  <p className="text-xs text-gray-500">Recibe resumen diario por correo</p>
                </div>
                <Toggle enabled={emailNotif} onToggle={() => setEmailNotif(!emailNotif)} />
              </div>
              <hr className="border-gray-100" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-700">Notificaciones Push</p>
                  <p className="text-xs text-gray-500">Alertas en tiempo real en el navegador</p>
                </div>
                <Toggle enabled={pushNotif} onToggle={() => setPushNotif(!pushNotif)} />
              </div>
              <hr className="border-gray-100" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-700">Notificaciones WhatsApp</p>
                  <p className="text-xs text-gray-500">Recibe alertas directamente en WhatsApp</p>
                </div>
                <Toggle enabled={waNotif} onToggle={() => setWaNotif(!waNotif)} />
              </div>
            </div>
          </div>

          {/* Auto-assignment + Working Hours + Timeout */}
          <div className="card">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600">
                <SettingsIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Reglas de Operacion</p>
                <p className="text-xs text-gray-500">Asignacion y horarios</p>
              </div>
            </div>

            <div className="space-y-4">
              {/* auto-assign */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-700">Asignacion Automatica</p>
                  <p className="text-xs text-gray-500">
                    Asigna nuevos chats al asesor con menos carga
                  </p>
                </div>
                <Toggle enabled={autoAssign} onToggle={() => setAutoAssign(!autoAssign)} />
              </div>

              <hr className="border-gray-100" />

              {/* working hours */}
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">Horario Laboral</p>
                <p className="text-xs text-gray-500 mb-2">
                  Fuera de horario se enviara mensaje automatico
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg border border-gray-200">
                    <ClockIcon className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-700 font-medium">Lun - Vie</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg border border-gray-200">
                    <span className="text-sm text-gray-700 font-medium">9:00</span>
                    <span className="text-gray-400">-</span>
                    <span className="text-sm text-gray-700 font-medium">18:00</span>
                  </div>
                  <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                    <EditIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <hr className="border-gray-100" />

              {/* response timeout */}
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">Timeout de Respuesta</p>
                <p className="text-xs text-gray-500 mb-2">
                  Tiempo maximo antes de reasignar el chat
                </p>
                <select
                  defaultValue="30"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-200 focus:border-green-400"
                >
                  <option value="15">15 minutos</option>
                  <option value="30">30 minutos</option>
                  <option value="60">1 hora</option>
                  <option value="120">2 horas</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Audit Section ───────────────────────────────────────── */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Auditoria del Sistema</h2>
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl ${scoreBg}`}
          >
            <ShieldIcon className={`w-5 h-5 ${scoreColor}`} />
            <span className={`text-sm font-bold ${scoreColor}`}>Salud: {score}%</span>
          </div>
        </div>

        {/* Health bar */}
        <div className="card mb-6">
          <div className="flex items-center gap-4 mb-3">
            <p className="text-sm font-medium text-gray-700">Puntuacion General</p>
            <span className={`text-2xl font-bold ${scoreColor}`}>{score}%</span>
          </div>
          <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                score >= 80
                  ? "bg-gradient-to-r from-green-400 to-green-600"
                  : score >= 60
                    ? "bg-gradient-to-r from-yellow-400 to-yellow-600"
                    : "bg-gradient-to-r from-red-400 to-red-600"
              }`}
              style={{ width: `${score}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-500">
            <span>
              {auditItems.filter((i) => i.status === "ok").length} correctos
            </span>
            <span>
              {auditItems.filter((i) => i.status === "warning").length} advertencias
            </span>
            <span>
              {auditItems.filter((i) => i.status === "error").length} errores
            </span>
          </div>
        </div>

        {/* Audit items list */}
        <div className="space-y-3">
          {auditItems.map((item) => (
            <div
              key={item.id}
              className={`card !p-4 border-l-4 ${
                item.status === "ok"
                  ? "border-l-green-500"
                  : item.status === "warning"
                    ? "border-l-yellow-500"
                    : "border-l-red-500"
              }`}
            >
              <div className="flex items-start gap-3">
                <AuditStatusIcon status={item.status} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-medium px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                      {item.category}
                    </span>
                    <span className="text-sm font-semibold text-gray-900">{item.item}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                  {item.status !== "ok" && item.recommendation && (
                    <div className="mt-2 flex items-start gap-2 p-2 rounded-lg bg-amber-50">
                      <span className="text-xs text-amber-700 font-medium flex-shrink-0 mt-0.5">
                        Recomendacion:
                      </span>
                      <p className="text-xs text-amber-800">{item.recommendation}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
