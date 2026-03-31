"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  SearchIcon,
  SendIcon,
  PlusIcon,
  PhoneIcon,
  MoreIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { conversations, messages } from "@/data/mockData";
import type { Conversation, Message } from "@/data/mockData";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function getInitials(name: string): string {
  const parts = name.split(" ");
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function relativeTime(iso: string): string {
  const now = new Date();
  const date = new Date(iso);
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return "ahora";
  if (diffMin < 60) return `hace ${diffMin} min`;
  const diffH = Math.floor(diffMin / 60);
  if (diffH < 24) return `hace ${diffH}h`;
  const diffD = Math.floor(diffH / 24);
  if (diffD === 1) return "ayer";
  return `hace ${diffD}d`;
}

function formatTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString("es-MX", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ---------------------------------------------------------------------------
// Status tick marks (WhatsApp-style checkmarks)
// ---------------------------------------------------------------------------

const TickIcon: React.FC<{ status: Message["status"] }> = ({ status }) => {
  if (status === "sent") {
    return (
      <svg
        className="w-4 h-4 text-gray-400 inline-block ml-1 flex-shrink-0"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="2 8 6 12 14 4" />
      </svg>
    );
  }
  if (status === "delivered") {
    return (
      <svg
        className="w-4 h-4 text-gray-400 inline-block ml-1 flex-shrink-0"
        viewBox="0 0 20 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="1 8 5 12 13 4" />
        <polyline points="6 8 10 12 18 4" />
      </svg>
    );
  }
  // read
  return (
    <svg
      className="w-4 h-4 text-[#53bdeb] inline-block ml-1 flex-shrink-0"
      viewBox="0 0 20 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="1 8 5 12 13 4" />
      <polyline points="6 8 10 12 18 4" />
    </svg>
  );
};

// ---------------------------------------------------------------------------
// Back arrow (inline SVG since no ArrowLeftIcon exists in Icons)
// ---------------------------------------------------------------------------

const ArrowLeftIcon: React.FC<{ className?: string }> = ({
  className = "w-6 h-6",
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

// ---------------------------------------------------------------------------
// Paperclip / Attachment icon
// ---------------------------------------------------------------------------

const PaperclipIcon: React.FC<{ className?: string }> = ({
  className = "w-6 h-6",
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
  </svg>
);

// ---------------------------------------------------------------------------
// Status helpers
// ---------------------------------------------------------------------------

function statusDotColor(status: Conversation["status"]): string {
  switch (status) {
    case "active":
      return "bg-green-500";
    case "waiting":
      return "bg-yellow-400";
    case "resolved":
      return "bg-gray-400";
  }
}

function statusLabel(status: Conversation["status"]): string {
  switch (status) {
    case "active":
      return "Activo";
    case "waiting":
      return "En espera";
    case "resolved":
      return "Resuelto";
  }
}

// ---------------------------------------------------------------------------
// Filter type
// ---------------------------------------------------------------------------

type FilterType = "all" | "active" | "waiting" | "resolved";

const filterChips: { label: string; value: FilterType }[] = [
  { label: "Todos", value: "all" },
  { label: "Activos", value: "active" },
  { label: "En espera", value: "waiting" },
  { label: "Resueltos", value: "resolved" },
];

// ---------------------------------------------------------------------------
// Quick replies
// ---------------------------------------------------------------------------

const quickReplies = [
  "Gracias por contactarnos",
  "Un momento por favor",
  "Le envio la informacion",
  "Agendemos una llamada",
];

// ===========================================================================
// Page Component
// ===========================================================================

export default function InboxPage() {
  const [selectedConversation, setSelectedConversation] = useState<
    string | null
  >(conversations.length > 0 ? conversations[0].id : null);
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [messageInput, setMessageInput] = useState("");
  const [mobileView, setMobileView] = useState<"list" | "chat">("list");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom of messages when conversation changes
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedConversation]);

  // -------------------------------------------------------------------------
  // Filtered conversations
  // -------------------------------------------------------------------------

  const filteredConversations = conversations.filter((conv) => {
    const matchesFilter =
      activeFilter === "all" || conv.status === activeFilter;
    const matchesSearch =
      searchQuery === "" ||
      conv.contactName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.contactPhone.includes(searchQuery) ||
      conv.lastMessage.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // -------------------------------------------------------------------------
  // Selected conversation data
  // -------------------------------------------------------------------------

  const currentConversation =
    conversations.find((c) => c.id === selectedConversation) ?? null;

  // -------------------------------------------------------------------------
  // Handlers
  // -------------------------------------------------------------------------

  function handleSelectConversation(id: string) {
    setSelectedConversation(id);
    setMobileView("chat");
  }

  function handleBackToList() {
    setMobileView("list");
  }

  function handleSend() {
    if (messageInput.trim() === "") return;
    // In a real app we would send the message here
    setMessageInput("");
  }

  function handleQuickReply(text: string) {
    setMessageInput(text);
  }

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------

  return (
    <div className="h-[calc(100vh-4rem)] flex bg-gray-50">
      {/* ================================================================= */}
      {/* LEFT PANEL: Conversation List                                      */}
      {/* ================================================================= */}
      <div
        className={`w-full md:w-1/3 md:max-w-[420px] md:min-w-[300px] flex flex-col bg-white border-r border-gray-200 ${
          mobileView === "chat" ? "hidden md:flex" : "flex"
        }`}
      >
        {/* Search bar */}
        <div className="p-3 border-b border-gray-100">
          <div className="flex items-center bg-gray-50 rounded-lg border border-gray-200 px-3 py-2 focus-within:ring-2 focus-within:ring-whatsapp/30 focus-within:border-whatsapp transition-all">
            <SearchIcon className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <input
              type="text"
              placeholder="Buscar conversaciones..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-none text-sm text-navy-500 placeholder-gray-400 ml-2 w-full"
            />
          </div>
        </div>

        {/* Filter chips */}
        <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-100 overflow-x-auto no-scrollbar">
          {filterChips.map((chip) => (
            <button
              key={chip.value}
              onClick={() => setActiveFilter(chip.value)}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                activeFilter === chip.value
                  ? "bg-whatsapp text-white shadow-sm"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Conversation list */}
        <div className="flex-1 overflow-y-auto">
          {filteredConversations.length === 0 && (
            <div className="flex flex-col items-center justify-center h-40 text-gray-400 text-sm">
              <p>No se encontraron conversaciones</p>
            </div>
          )}

          {filteredConversations.map((conv) => {
            const isSelected = selectedConversation === conv.id;

            return (
              <button
                key={conv.id}
                onClick={() => handleSelectConversation(conv.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors duration-150 border-b border-gray-50 hover:bg-gray-50 ${
                  isSelected
                    ? "bg-whatsapp/5 border-l-2 border-l-whatsapp"
                    : ""
                }`}
              >
                {/* Avatar */}
                <div className="relative flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-whatsapp to-whatsapp-dark flex items-center justify-center">
                    <span className="text-white text-sm font-bold">
                      {getInitials(conv.contactName)}
                    </span>
                  </div>
                  {/* Status dot */}
                  <span
                    className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${statusDotColor(
                      conv.status
                    )}`}
                  />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-navy-500 truncate">
                      {conv.contactName}
                    </span>
                    <span className="text-xs text-gray-400 whitespace-nowrap ml-2">
                      {relativeTime(conv.timestamp)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-0.5">
                    <p className="text-xs text-gray-500 truncate pr-2">
                      {conv.lastMessage}
                    </p>
                    {conv.unread > 0 && (
                      <span className="flex-shrink-0 min-w-[20px] h-5 rounded-full bg-whatsapp text-white text-xs font-bold flex items-center justify-center px-1.5">
                        {conv.unread}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================================================================= */}
      {/* RIGHT PANEL: Chat View                                             */}
      {/* ================================================================= */}
      <div
        className={`flex-1 flex flex-col bg-[#efeae2] ${
          mobileView === "list" ? "hidden md:flex" : "flex"
        }`}
      >
        {currentConversation ? (
          <>
            {/* Chat header */}
            <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-200 shadow-sm">
              <div className="flex items-center gap-3">
                {/* Mobile back button */}
                <button
                  onClick={handleBackToList}
                  className="md:hidden p-1 -ml-1 rounded-lg text-navy-300 hover:text-navy-500 hover:bg-gray-100 transition-colors"
                  aria-label="Volver"
                >
                  <ArrowLeftIcon className="w-5 h-5" />
                </button>

                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-whatsapp to-whatsapp-dark flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-sm font-bold">
                    {getInitials(currentConversation.contactName)}
                  </span>
                </div>

                {/* Contact info */}
                <div>
                  <h3 className="text-sm font-semibold text-navy-500 leading-tight">
                    {currentConversation.contactName}
                  </h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-gray-500">
                      {currentConversation.contactPhone}
                    </span>
                    <span
                      className={`inline-block w-2 h-2 rounded-full ${statusDotColor(
                        currentConversation.status
                      )}`}
                    />
                    <span className="text-xs text-gray-400">
                      {statusLabel(currentConversation.status)}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Asesor: {currentConversation.assignedTo}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1">
                <button
                  className="p-2 rounded-lg text-navy-300 hover:text-navy-500 hover:bg-gray-100 transition-colors"
                  aria-label="Llamar"
                >
                  <PhoneIcon className="w-5 h-5" />
                </button>
                <button
                  className="p-2 rounded-lg text-navy-300 hover:text-navy-500 hover:bg-gray-100 transition-colors"
                  aria-label="Mas opciones"
                >
                  <MoreIcon className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Messages area */}
            <div
              className="flex-1 overflow-y-auto px-4 py-4 space-y-2"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c8c3bb' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
              }}
            >
              {messages.map((msg) => {
                const isOutgoing = msg.sender === "user";
                const isTemplate = msg.type === "template";

                return (
                  <div
                    key={msg.id}
                    className={`flex ${
                      isOutgoing ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`relative max-w-[85%] sm:max-w-[70%] rounded-lg px-3 py-2 shadow-sm ${
                        isOutgoing
                          ? "bg-[#DCF8C6] rounded-tr-none"
                          : "bg-white rounded-tl-none"
                      }`}
                    >
                      {/* Template badge */}
                      {isTemplate && (
                        <div className="flex items-center gap-1.5 mb-1 pb-1 border-b border-gray-200/70">
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-whatsapp" />
                          <span className="text-[10px] font-semibold text-whatsapp-dark uppercase tracking-wide">
                            Plantilla
                          </span>
                        </div>
                      )}

                      {/* Message content */}
                      <p className="text-sm text-navy-500 whitespace-pre-wrap leading-relaxed">
                        {msg.content}
                      </p>

                      {/* Timestamp & ticks */}
                      <div className="flex items-center justify-end gap-0.5 mt-1 -mb-0.5">
                        <span className="text-[10px] text-gray-500">
                          {formatTime(msg.timestamp)}
                        </span>
                        {isOutgoing && <TickIcon status={msg.status} />}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick reply buttons */}
            <div className="bg-white border-t border-gray-100 px-3 py-2 overflow-x-auto no-scrollbar">
              <div className="flex items-center gap-2">
                {quickReplies.map((text) => (
                  <button
                    key={text}
                    onClick={() => handleQuickReply(text)}
                    className="px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap bg-gray-100 text-gray-600 hover:bg-whatsapp/10 hover:text-whatsapp-dark border border-gray-200 hover:border-whatsapp/30 transition-all duration-200"
                  >
                    {text}
                  </button>
                ))}
              </div>
            </div>

            {/* Message input area */}
            <div className="bg-white border-t border-gray-200 px-3 py-2">
              <div className="flex items-center gap-2">
                {/* Attachment */}
                <button
                  className="p-2 rounded-full text-gray-500 hover:text-navy-500 hover:bg-gray-100 transition-colors flex-shrink-0"
                  aria-label="Adjuntar archivo"
                >
                  <PaperclipIcon className="w-5 h-5" />
                </button>

                {/* Text input */}
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="Escribe un mensaje..."
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2.5 text-sm text-navy-500 placeholder-gray-400 outline-none focus:ring-2 focus:ring-whatsapp/30 focus:border-whatsapp transition-all"
                />

                {/* Send button */}
                <button
                  onClick={handleSend}
                  className="p-2.5 rounded-full text-white flex-shrink-0 transition-all duration-200 hover:shadow-lg hover:scale-105"
                  style={{
                    background:
                      "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
                  }}
                  aria-label="Enviar mensaje"
                >
                  <SendIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          /* Empty state - no conversation selected */
          <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
            <div className="w-20 h-20 rounded-full bg-whatsapp/10 flex items-center justify-center mb-5">
              <WhatsAppIcon className="w-10 h-10 text-whatsapp" />
            </div>
            <h3 className="text-lg font-semibold text-navy-500 mb-1">
              WhatsConnect Inbox
            </h3>
            <p className="text-sm text-gray-500 max-w-xs">
              Selecciona una conversacion del panel izquierdo para comenzar a
              chatear con tus contactos.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
