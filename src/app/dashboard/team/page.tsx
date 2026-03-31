"use client";

import { teamMembers } from "@/data/mockData";
import type { TeamMember } from "@/data/mockData";
import {
  PlusIcon,
  MailIcon,
  EditIcon,
  MoreIcon,
  CheckIcon,
  CloseIcon,
  TeamIcon,
  ClockIcon,
  InboxIcon,
} from "@/components/Icons";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

type Role = TeamMember["role"];
type Status = TeamMember["status"];

const ROLE_LABELS: Record<Role, string> = {
  admin: "Administrador",
  manager: "Manager",
  advisor: "Asesor",
};

const ROLE_BADGE: Record<Role, string> = {
  admin: "bg-purple-100 text-purple-700",
  manager: "bg-blue-100 text-blue-700",
  advisor: "bg-green-100 text-green-700",
};

const STATUS_LABELS: Record<Status, string> = {
  online: "En linea",
  offline: "Desconectado",
  away: "Ausente",
};

const STATUS_DOT: Record<Status, string> = {
  online: "bg-green-500",
  offline: "bg-gray-400",
  away: "bg-yellow-500",
};

const STATUS_BORDER: Record<Status, string> = {
  online: "border-green-500",
  offline: "border-gray-300",
  away: "border-yellow-500",
};

const AVATAR_COLORS = [
  "from-whatsapp to-whatsapp-dark",
  "from-blue-500 to-indigo-600",
  "from-purple-500 to-pink-500",
  "from-orange-400 to-rose-500",
  "from-teal-400 to-cyan-600",
];

function avatarGradient(index: number) {
  return AVATAR_COLORS[index % AVATAR_COLORS.length];
}

/* ------------------------------------------------------------------ */
/* Permissions Matrix                                                  */
/* ------------------------------------------------------------------ */

interface PermissionRow {
  label: string;
  admin: boolean;
  manager: boolean;
  advisor: boolean;
}

const permissions: PermissionRow[] = [
  { label: "Acceso completo al sistema", admin: true, manager: false, advisor: false },
  { label: "Gestionar miembros del equipo", admin: true, manager: false, advisor: false },
  { label: "Configuracion del sistema", admin: true, manager: false, advisor: false },
  { label: "Acceso a todos los pipelines", admin: true, manager: true, advisor: false },
  { label: "Ver reportes y estadisticas", admin: true, manager: true, advisor: false },
  { label: "Gestionar asesores", admin: true, manager: true, advisor: false },
  { label: "Responder chats", admin: true, manager: true, advisor: true },
  { label: "Actualizar contactos", admin: true, manager: true, advisor: true },
  { label: "Ver pipeline propio", admin: true, manager: true, advisor: true },
];

/* ================================================================== */
/* Team Page                                                           */
/* ================================================================== */

export default function TeamPage() {
  /* derived stats */
  const totalMembers = teamMembers.length;
  const onlineNow = teamMembers.filter((m) => m.status === "online").length;

  const avgResponseTime = (() => {
    const nums = teamMembers.map((m) => parseFloat(m.responseTime));
    const avg = nums.reduce((a, b) => a + b, 0) / nums.length;
    return `${avg.toFixed(1)} min`;
  })();

  return (
    <div className="p-6 space-y-8">
      {/* ── Header ──────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="gradient-text text-3xl">Equipo</h1>
        <button className="btn-gradient gap-2 text-sm">
          <PlusIcon className="w-4 h-4" />
          Invitar Miembro
        </button>
      </div>

      {/* ── Team Stats ──────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* total */}
        <div className="card flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-purple-100 text-purple-600">
            <TeamIcon className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Miembros</p>
            <p className="text-2xl font-bold text-gray-900">{totalMembers}</p>
          </div>
        </div>

        {/* online */}
        <div className="card flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-green-100 text-green-600">
            <InboxIcon className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">En Linea Ahora</p>
            <p className="text-2xl font-bold text-gray-900">
              {onlineNow}
              <span className="ml-2 inline-block w-2.5 h-2.5 rounded-full bg-green-500 align-middle" />
            </p>
          </div>
        </div>

        {/* avg response */}
        <div className="card flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-blue-100 text-blue-600">
            <ClockIcon className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Tiempo Resp. Promedio</p>
            <p className="text-2xl font-bold text-gray-900">{avgResponseTime}</p>
          </div>
        </div>
      </div>

      {/* ── Team Members Grid ───────────────────────────────────── */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Miembros del Equipo</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {teamMembers.map((member, idx) => (
            <div
              key={member.id}
              className="card hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              {/* top row: avatar + info */}
              <div className="flex items-start gap-4">
                {/* avatar */}
                <div className="relative flex-shrink-0">
                  <div
                    className={`w-14 h-14 rounded-full bg-gradient-to-br ${avatarGradient(idx)} flex items-center justify-center text-white font-bold text-lg border-[3px] ${STATUS_BORDER[member.status]}`}
                  >
                    {member.avatar}
                  </div>
                  {/* status dot on avatar */}
                  <span
                    className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white ${STATUS_DOT[member.status]}`}
                  />
                </div>

                {/* name + email + role */}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 truncate">{member.name}</p>
                  <p className="text-sm text-gray-500 truncate">{member.email}</p>
                  <div className="mt-1 flex items-center gap-2 flex-wrap">
                    <span
                      className={`inline-block text-xs font-medium px-2.5 py-0.5 rounded-full ${ROLE_BADGE[member.role]}`}
                    >
                      {ROLE_LABELS[member.role]}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <span className={`w-2 h-2 rounded-full ${STATUS_DOT[member.status]}`} />
                      {STATUS_LABELS[member.status]}
                    </span>
                  </div>
                </div>
              </div>

              {/* divider */}
              <hr className="my-4 border-gray-100" />

              {/* stats row */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-lg font-bold text-gray-900">{member.activeChats}</p>
                  <p className="text-[11px] text-gray-500 leading-tight">Chats Activos</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900">{member.closedDeals}</p>
                  <p className="text-[11px] text-gray-500 leading-tight">Deals Cerrados</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900">{member.responseTime}</p>
                  <p className="text-[11px] text-gray-500 leading-tight">Tiempo Resp.</p>
                </div>
              </div>

              {/* divider */}
              <hr className="my-4 border-gray-100" />

              {/* action buttons */}
              <div className="flex items-center justify-end gap-2">
                <button
                  className="p-2 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                  title="Enviar correo"
                >
                  <MailIcon className="w-4 h-4" />
                </button>
                <button
                  className="p-2 rounded-lg text-gray-400 hover:text-purple-600 hover:bg-purple-50 transition-colors"
                  title="Editar"
                >
                  <EditIcon className="w-4 h-4" />
                </button>
                <button
                  className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                  title="Mas opciones"
                >
                  <MoreIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Roles & Permissions ─────────────────────────────────── */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Roles y Permisos</h2>
        <div className="card overflow-x-auto !p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-left">
                <th className="px-6 py-4 font-semibold text-gray-700">Permiso</th>
                <th className="px-6 py-4 text-center font-semibold text-purple-700">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-purple-500" />
                    Admin
                  </span>
                </th>
                <th className="px-6 py-4 text-center font-semibold text-blue-700">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                    Manager
                  </span>
                </th>
                <th className="px-6 py-4 text-center font-semibold text-green-700">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-green-500" />
                    Asesor
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {permissions.map((perm, idx) => (
                <tr
                  key={perm.label}
                  className={idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"}
                >
                  <td className="px-6 py-3 text-gray-700">{perm.label}</td>
                  <td className="px-6 py-3 text-center">
                    {perm.admin ? (
                      <CheckIcon className="w-5 h-5 text-green-500 mx-auto" />
                    ) : (
                      <CloseIcon className="w-5 h-5 text-gray-300 mx-auto" />
                    )}
                  </td>
                  <td className="px-6 py-3 text-center">
                    {perm.manager ? (
                      <CheckIcon className="w-5 h-5 text-green-500 mx-auto" />
                    ) : (
                      <CloseIcon className="w-5 h-5 text-gray-300 mx-auto" />
                    )}
                  </td>
                  <td className="px-6 py-3 text-center">
                    {perm.advisor ? (
                      <CheckIcon className="w-5 h-5 text-green-500 mx-auto" />
                    ) : (
                      <CloseIcon className="w-5 h-5 text-gray-300 mx-auto" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
