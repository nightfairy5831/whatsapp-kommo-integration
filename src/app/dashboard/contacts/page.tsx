"use client";

import { useState, useMemo } from "react";
import { contacts } from "@/data/mockData";
import type { Contact } from "@/data/mockData";
import {
  PlusIcon,
  SearchIcon,
  WhatsAppIcon,
  EditIcon,
  MoreIcon,
  ChevronDownIcon,
  FilterIcon,
  CloseIcon,
  PhoneIcon,
  MailIcon,
  TagIcon,
  ContactsIcon,
} from "@/components/Icons";

// ── Helpers ────────────────────────────────────────────────────────────────

type Status = Contact["status"];

const PAGE_SIZE = 12;

const STATUS_LABELS: Record<Status, string> = {
  new: "Nuevo",
  contacted: "Contactado",
  interested: "Interesado",
  negotiation: "Negociación",
  closed: "Cerrado",
};

const STATUS_BADGE: Record<Status, string> = {
  new: "bg-blue-100 text-blue-700 border-blue-200",
  contacted: "bg-yellow-100 text-yellow-700 border-yellow-200",
  interested: "bg-green-100 text-green-700 border-green-200",
  negotiation: "bg-purple-100 text-purple-700 border-purple-200",
  closed: "bg-emerald-100 text-emerald-700 border-emerald-200",
};

const STATUS_BORDER: Record<Status, string> = {
  new: "border-l-blue-500",
  contacted: "border-l-yellow-500",
  interested: "border-l-green-500",
  negotiation: "border-l-purple-500",
  closed: "border-l-emerald-500",
};

const STATUS_DOT: Record<Status, string> = {
  new: "bg-blue-500",
  contacted: "bg-yellow-500",
  interested: "bg-green-500",
  negotiation: "bg-purple-500",
  closed: "bg-emerald-500",
};

const AVATAR_GRADIENTS = [
  "from-whatsapp to-whatsapp-dark",
  "from-blue-500 to-indigo-600",
  "from-purple-500 to-pink-500",
  "from-orange-400 to-rose-500",
  "from-teal-400 to-cyan-600",
];

function avatarGradient(index: number) {
  return AVATAR_GRADIENTS[index % AVATAR_GRADIENTS.length];
}

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Ahora";
  if (mins < 60) return `Hace ${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `Hace ${hrs}h`;
  const days = Math.floor(hrs / 24);
  return `Hace ${days}d`;
}

// ── Sort helpers ───────────────────────────────────────────────────────────

type SortKey = "name" | "status" | "lastMessageTime" | "source" | "assignedTo";
type SortDir = "asc" | "desc";

function compareContacts(a: Contact, b: Contact, key: SortKey, dir: SortDir): number {
  let cmp = 0;
  if (key === "lastMessageTime") {
    cmp = new Date(a.lastMessageTime).getTime() - new Date(b.lastMessageTime).getTime();
  } else {
    cmp = (a[key] as string).localeCompare(b[key] as string, "es");
  }
  return dir === "asc" ? cmp : -cmp;
}

// ── Component ──────────────────────────────────────────────────────────────

export default function ContactsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<Status | "all">("all");
  const [sortKey, setSortKey] = useState<SortKey>("lastMessageTime");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // ── Derived data ──────────────────────────────────────────────────────

  const filtered = useMemo(() => {
    let result = [...contacts];
    if (statusFilter !== "all") {
      result = result.filter((c) => c.status === statusFilter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.phone.includes(q) ||
          c.email.toLowerCase().includes(q)
      );
    }
    result.sort((a, b) => compareContacts(a, b, sortKey, sortDir));
    return result;
  }, [search, statusFilter, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedStart = (safePage - 1) * PAGE_SIZE;
  const paginatedEnd = Math.min(paginatedStart + PAGE_SIZE, filtered.length);
  const paginated = filtered.slice(paginatedStart, paginatedEnd);

  const stats = useMemo(() => {
    const counts: Record<Status, number> = {
      new: 0,
      contacted: 0,
      interested: 0,
      negotiation: 0,
      closed: 0,
    };
    contacts.forEach((c) => counts[c.status]++);
    return counts;
  }, []);

  // ── Sort handler ──────────────────────────────────────────────────────

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  function SortIndicator({ col }: { col: SortKey }) {
    if (sortKey !== col) return <ChevronDownIcon className="w-3 h-3 opacity-30 ml-1 inline" />;
    return (
      <ChevronDownIcon
        className={`w-3 h-3 ml-1 inline text-whatsapp transition-transform ${
          sortDir === "asc" ? "rotate-180" : ""
        }`}
      />
    );
  }

  // Reset page when filters change
  const handleSearchChange = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleFilterChange = (value: Status | "all") => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  // ── Render ────────────────────────────────────────────────────────────

  return (
    <div className="p-6 space-y-6">
      {/* ── Header ───────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="gradient-text text-2xl sm:text-3xl font-bold">Contactos</h1>
        <button className="btn-gradient gap-2 text-sm px-4 py-2.5">
          <PlusIcon className="w-4 h-4" />
          Agregar Contacto
        </button>
      </div>

      {/* ── Search + Filter ──────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <SearchIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Buscar por nombre, teléfono o email..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-whatsapp/40 focus:border-whatsapp transition"
          />
          {search && (
            <button
              onClick={() => handleSearchChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Status filter */}
        <div className="relative">
          <FilterIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <select
            value={statusFilter}
            onChange={(e) => handleFilterChange(e.target.value as Status | "all")}
            className="appearance-none pl-10 pr-10 py-2.5 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-whatsapp/40 focus:border-whatsapp transition cursor-pointer"
          >
            <option value="all">Todos los estados</option>
            <option value="new">Nuevo</option>
            <option value="contacted">Contactado</option>
            <option value="interested">Interesado</option>
            <option value="negotiation">Negociación</option>
            <option value="closed">Cerrado</option>
          </select>
          <ChevronDownIcon className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* ── Stats Row (4 cards) ──────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Total Contacts */}
        <div className="card !p-4 border-l-4 border-l-navy-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider">Total Contactos</p>
              <p className="text-2xl font-bold text-navy-500 mt-1">{contacts.length}</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-navy-500/10 flex items-center justify-center">
              <ContactsIcon className="w-5 h-5 text-navy-500" />
            </div>
          </div>
        </div>

        {/* New Leads */}
        <div className="card !p-4 border-l-4 border-l-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                <p className="text-xs text-gray-500 uppercase tracking-wider">Nuevos Leads</p>
              </div>
              <p className="text-2xl font-bold text-navy-500 mt-1">{stats.new}</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
              <PlusIcon className="w-5 h-5 text-blue-500" />
            </div>
          </div>
        </div>

        {/* Interested */}
        <div className="card !p-4 border-l-4 border-l-green-500">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                <p className="text-xs text-gray-500 uppercase tracking-wider">Interesados</p>
              </div>
              <p className="text-2xl font-bold text-navy-500 mt-1">{stats.interested}</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center">
              <WhatsAppIcon className="w-5 h-5 text-green-500" />
            </div>
          </div>
        </div>

        {/* Closed */}
        <div className="card !p-4 border-l-4 border-l-emerald-500">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <p className="text-xs text-gray-500 uppercase tracking-wider">Cerrados</p>
              </div>
              <p className="text-2xl font-bold text-navy-500 mt-1">{stats.closed}</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
              <TagIcon className="w-5 h-5 text-emerald-500" />
            </div>
          </div>
        </div>
      </div>

      {/* ── Table (desktop) ──────────────────────────────────────────── */}
      <div className="card !p-0 overflow-hidden hidden lg:block">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                <th
                  className="px-4 py-3 text-left cursor-pointer select-none hover:text-navy-500 transition"
                  onClick={() => handleSort("name")}
                >
                  Nombre <SortIndicator col="name" />
                </th>
                <th className="px-4 py-3 text-left">Teléfono</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th
                  className="px-4 py-3 text-left cursor-pointer select-none hover:text-navy-500 transition"
                  onClick={() => handleSort("status")}
                >
                  Estado <SortIndicator col="status" />
                </th>
                <th
                  className="px-4 py-3 text-left cursor-pointer select-none hover:text-navy-500 transition"
                  onClick={() => handleSort("source")}
                >
                  Fuente <SortIndicator col="source" />
                </th>
                <th
                  className="px-4 py-3 text-left cursor-pointer select-none hover:text-navy-500 transition"
                  onClick={() => handleSort("assignedTo")}
                >
                  Asignado a <SortIndicator col="assignedTo" />
                </th>
                <th
                  className="px-4 py-3 text-left cursor-pointer select-none hover:text-navy-500 transition"
                  onClick={() => handleSort("lastMessageTime")}
                >
                  Último mensaje <SortIndicator col="lastMessageTime" />
                </th>
                <th className="px-4 py-3 text-left">Tags</th>
                <th className="px-4 py-3 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {paginated.map((contact, idx) => (
                <tr
                  key={contact.id}
                  className="hover:bg-gray-50/80 transition cursor-pointer group"
                  onClick={() =>
                    setExpandedId(expandedId === contact.id ? null : contact.id)
                  }
                >
                  {/* Name + Avatar */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-full bg-gradient-to-br ${avatarGradient(
                          paginatedStart + idx
                        )} flex items-center justify-center text-white text-xs font-bold shrink-0`}
                      >
                        {contact.avatar}
                      </div>
                      <span className="font-medium text-navy-500 whitespace-nowrap">
                        {contact.name}
                      </span>
                    </div>
                  </td>

                  {/* Phone */}
                  <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{contact.phone}</td>

                  {/* Email */}
                  <td className="px-4 py-3 text-gray-600 max-w-[180px] truncate">
                    {contact.email}
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full border ${
                        STATUS_BADGE[contact.status]
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[contact.status]}`} />
                      {STATUS_LABELS[contact.status]}
                    </span>
                  </td>

                  {/* Source */}
                  <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{contact.source}</td>

                  {/* Assigned To */}
                  <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                    {contact.assignedTo}
                  </td>

                  {/* Last Message */}
                  <td className="px-4 py-3">
                    <div className="max-w-[200px]">
                      <p className="text-gray-700 text-xs truncate">{contact.lastMessage}</p>
                      <p className="text-gray-400 text-[11px] mt-0.5">
                        {timeAgo(contact.lastMessageTime)}
                      </p>
                    </div>
                  </td>

                  {/* Tags */}
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1 max-w-[180px]">
                      {contact.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="inline-block text-[10px] font-medium px-2 py-0.5 rounded-full bg-navy-50 text-navy-400 border border-navy-100"
                        >
                          {tag}
                        </span>
                      ))}
                      {contact.tags.length > 2 && (
                        <span className="inline-block text-[10px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
                          +{contact.tags.length - 2}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-center gap-1">
                      <button
                        title="Enviar mensaje por WhatsApp"
                        className="p-1.5 rounded-lg text-gray-400 hover:text-whatsapp hover:bg-whatsapp/10 transition"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                      </button>
                      <button
                        title="Editar contacto"
                        className="p-1.5 rounded-lg text-gray-400 hover:text-navy-500 hover:bg-navy-50 transition"
                      >
                        <EditIcon className="w-4 h-4" />
                      </button>
                      <button
                        title="Más opciones"
                        className="p-1.5 rounded-lg text-gray-400 hover:text-navy-500 hover:bg-navy-50 transition"
                      >
                        <MoreIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-4 py-12 text-center text-gray-400">
                    <SearchIcon className="w-8 h-8 mx-auto mb-2 opacity-40" />
                    <p className="text-sm">No se encontraron contactos con esos filtros.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Expandable detail row (desktop) ──────────────────────────── */}
      {expandedId && (
        <div className="card !p-0 overflow-hidden hidden lg:block -mt-3">
          {(() => {
            const c = contacts.find((ct) => ct.id === expandedId);
            if (!c) return null;
            return (
              <div className="p-5 bg-gradient-to-r from-gray-50 to-white border-l-4 border-l-whatsapp">
                <div className="flex items-start justify-between gap-6">
                  {/* Left: details */}
                  <div className="flex items-start gap-4 flex-1">
                    <div
                      className={`w-14 h-14 rounded-full bg-gradient-to-br ${avatarGradient(
                        contacts.indexOf(c)
                      )} flex items-center justify-center text-white font-bold text-lg shrink-0`}
                    >
                      {c.avatar}
                    </div>
                    <div className="space-y-2 min-w-0">
                      <div>
                        <h3 className="font-semibold text-navy-500 text-lg">{c.name}</h3>
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full border ${
                            STATUS_BADGE[c.status]
                          } mt-1`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[c.status]}`} />
                          {STATUS_LABELS[c.status]}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <PhoneIcon className="w-3.5 h-3.5 text-gray-400" />
                          {c.phone}
                        </div>
                        <div className="flex items-center gap-2">
                          <MailIcon className="w-3.5 h-3.5 text-gray-400" />
                          {c.email}
                        </div>
                        <div className="flex items-center gap-2 text-gray-500">
                          <span className="text-xs font-medium text-gray-400">Fuente:</span>
                          {c.source}
                        </div>
                        <div className="flex items-center gap-2 text-gray-500">
                          <span className="text-xs font-medium text-gray-400">Asignado:</span>
                          {c.assignedTo}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 flex-wrap">
                        <TagIcon className="w-3.5 h-3.5 text-gray-400" />
                        {c.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-block text-[11px] font-medium px-2 py-0.5 rounded-full bg-navy-50 text-navy-400 border border-navy-100"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="bg-white rounded-lg border border-gray-100 p-3 mt-1">
                        <p className="text-xs font-medium text-gray-400 mb-1">Último mensaje</p>
                        <p className="text-sm text-gray-700">{c.lastMessage}</p>
                        <p className="text-[11px] text-gray-400 mt-1">
                          {timeAgo(c.lastMessageTime)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right: actions */}
                  <div className="flex flex-col gap-2 shrink-0">
                    <button className="btn-gradient gap-2 text-xs !px-4 !py-2">
                      <WhatsAppIcon className="w-4 h-4" />
                      Enviar mensaje
                    </button>
                    <button className="btn-gradient-navy gap-2 text-xs !px-4 !py-2">
                      <EditIcon className="w-4 h-4" />
                      Editar contacto
                    </button>
                    <button
                      onClick={() => setExpandedId(null)}
                      className="text-xs text-gray-400 hover:text-gray-600 transition mt-1 text-center"
                    >
                      Cerrar
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ── Cards (mobile / tablet) ──────────────────────────────────── */}
      <div className="lg:hidden space-y-3">
        {paginated.map((contact, idx) => (
          <div
            key={contact.id}
            className={`card !p-0 overflow-hidden border-l-4 ${STATUS_BORDER[contact.status]}`}
          >
            {/* Card header */}
            <div
              className="p-4 cursor-pointer"
              onClick={() =>
                setExpandedId(expandedId === contact.id ? null : contact.id)
              }
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${avatarGradient(
                    paginatedStart + idx
                  )} flex items-center justify-center text-white text-xs font-bold shrink-0`}
                >
                  {contact.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-navy-500 text-sm truncate">{contact.name}</h3>
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full border shrink-0 ${
                        STATUS_BADGE[contact.status]
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[contact.status]}`}
                      />
                      {STATUS_LABELS[contact.status]}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">{contact.phone}</p>
                  <p className="text-xs text-gray-400 truncate mt-1">{contact.lastMessage}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex gap-1 flex-wrap">
                      {contact.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="inline-block text-[9px] font-medium px-1.5 py-0.5 rounded-full bg-navy-50 text-navy-400 border border-navy-100"
                        >
                          {tag}
                        </span>
                      ))}
                      {contact.tags.length > 2 && (
                        <span className="inline-block text-[9px] font-medium px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-500">
                          +{contact.tags.length - 2}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-gray-400">
                      {timeAgo(contact.lastMessageTime)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Expanded detail */}
            {expandedId === contact.id && (
              <div className="border-t border-gray-100 bg-gray-50/50 px-4 py-3 space-y-3">
                <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                  <div>
                    <span className="text-gray-400 block">Email</span>
                    <span className="truncate block">{contact.email}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block">Fuente</span>
                    {contact.source}
                  </div>
                  <div>
                    <span className="text-gray-400 block">Asignado a</span>
                    {contact.assignedTo}
                  </div>
                  <div>
                    <span className="text-gray-400 block">Tags</span>
                    <div className="flex gap-1 flex-wrap mt-0.5">
                      {contact.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-block text-[9px] font-medium px-1.5 py-0.5 rounded-full bg-navy-50 text-navy-400 border border-navy-100"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="btn-gradient gap-1.5 text-xs !px-3 !py-1.5 flex-1">
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    WhatsApp
                  </button>
                  <button className="btn-gradient-navy gap-1.5 text-xs !px-3 !py-1.5 flex-1">
                    <EditIcon className="w-3.5 h-3.5" />
                    Editar
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="card text-center py-12 text-gray-400">
            <SearchIcon className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <p className="text-sm">No se encontraron contactos con esos filtros.</p>
          </div>
        )}
      </div>

      {/* ── Pagination ────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm px-1">
        <span className="text-gray-500">
          Mostrando {filtered.length > 0 ? paginatedStart + 1 : 0}-{paginatedEnd} de {filtered.length} contactos
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={safePage <= 1}
            className="px-4 py-2 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-gray-200"
          >
            Anterior
          </button>
          <span className="text-xs text-gray-400 px-2">
            {safePage} / {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={safePage >= totalPages}
            className="px-4 py-2 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-gray-200"
          >
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
}
