"use client";

import {
  ContactsIcon,
  InboxIcon,
  CampaignIcon,
  ChartIcon,
  WhatsAppIcon,
  LinkIcon,
  CheckIcon,
} from "@/components/Icons";
import {
  dashboardStats,
  weeklyData,
  recentActivity,
  integrationStatus,
} from "@/data/mockData";

/* ------------------------------------------------------------------ */
/* Helper: format large numbers with commas                           */
/* ------------------------------------------------------------------ */
function fmt(n: number): string {
  return n.toLocaleString("en-US");
}

/* ------------------------------------------------------------------ */
/* Helper: relative time label                                        */
/* ------------------------------------------------------------------ */
function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Ahora mismo";
  if (mins < 60) return `Hace ${mins} min`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `Hace ${hours}h`;
  const days = Math.floor(hours / 24);
  return `Hace ${days}d`;
}

/* ------------------------------------------------------------------ */
/* Activity type badge styling                                        */
/* ------------------------------------------------------------------ */
const activityColors: Record<string, { bg: string; text: string }> = {
  message: { bg: "bg-green-100", text: "text-green-700" },
  lead: { bg: "bg-blue-100", text: "text-blue-700" },
  deal: { bg: "bg-purple-100", text: "text-purple-700" },
  campaign: { bg: "bg-orange-100", text: "text-orange-700" },
};

/* ================================================================== */
/* Dashboard Page                                                     */
/* ================================================================== */
export default function DashboardPage() {
  /* ----- KPI card data ------------------------------------------- */
  const kpis = [
    {
      label: "Total Leads",
      value: fmt(dashboardStats.totalLeads),
      change: `+${dashboardStats.monthlyGrowth}%`,
      positive: true,
      Icon: ContactsIcon,
    },
    {
      label: "Active Conversations",
      value: fmt(dashboardStats.activeConversations),
      change: `${dashboardStats.responseRate}% resp.`,
      positive: true,
      Icon: InboxIcon,
    },
    {
      label: "Campaigns Sent",
      value: fmt(dashboardStats.campaignsSent),
      change: "This month",
      positive: true,
      Icon: CampaignIcon,
    },
    {
      label: "Conversion Rate",
      value: `${dashboardStats.conversionRate}%`,
      change: `Avg. ${dashboardStats.avgResponseTime}`,
      positive: true,
      Icon: ChartIcon,
    },
  ];

  /* ----- Chart helpers ------------------------------------------- */
  const maxMessages = Math.max(...weeklyData.map((d) => d.messages));
  const maxLeads = Math.max(...weeklyData.map((d) => d.leads));

  /* ----- Integration items --------------------------------------- */
  const integrations = [
    {
      name: "WhatsApp API",
      status: integrationStatus.waba.status,
      detail: `${integrationStatus.waba.phoneNumber} - Quality: ${integrationStatus.waba.qualityRating}`,
      subDetail: integrationStatus.waba.messagingLimit,
      Icon: WhatsAppIcon,
    },
    {
      name: "AiSensy",
      status: integrationStatus.aisensy.status,
      detail: `Plan ${integrationStatus.aisensy.plan}`,
      subDetail: `${integrationStatus.aisensy.templatesApproved} templates approved, ${integrationStatus.aisensy.templatesPending} pending`,
      Icon: LinkIcon,
    },
    {
      name: "Kommo CRM",
      status: integrationStatus.kommo.status,
      detail: `Pipeline: ${integrationStatus.kommo.pipeline}`,
      subDetail: `${fmt(integrationStatus.kommo.contacts)} contacts synced`,
      Icon: LinkIcon,
    },
  ];

  /* ================================================================ */
  /* Render                                                           */
  /* ================================================================ */
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      {/* ---------------------------------------------------------- */}
      {/* Welcome Banner                                              */}
      {/* ---------------------------------------------------------- */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0B1437] to-[#1E3456] p-6 sm:p-8 text-white">
        {/* Decorative circles */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full" />
        <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-whatsapp/10 rounded-full" />

        <h2 className="text-xl sm:text-2xl font-bold">
          Buenos d&iacute;as, William
        </h2>
        <p className="mt-1 text-sm sm:text-base text-gray-300 max-w-xl">
          You have{" "}
          <span className="text-whatsapp font-semibold">
            {fmt(dashboardStats.activeConversations)} active conversations
          </span>{" "}
          and{" "}
          <span className="text-whatsapp font-semibold">
            {fmt(dashboardStats.messagesThisWeek)} messages
          </span>{" "}
          this week. Keep up the great work!
        </p>
      </section>

      {/* ---------------------------------------------------------- */}
      {/* KPI Cards                                                   */}
      {/* ---------------------------------------------------------- */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
        {kpis.map((kpi) => {
          const Icon = kpi.Icon;
          return (
            <div key={kpi.label} className="card flex items-start gap-4">
              {/* Icon */}
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-whatsapp/10 flex items-center justify-center">
                <Icon className="w-6 h-6 text-whatsapp" />
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-500 truncate">{kpi.label}</p>
                <p className="text-2xl font-bold text-navy-500 leading-tight">
                  {kpi.value}
                </p>
                <span
                  className={`inline-block mt-1 text-xs font-medium px-2 py-0.5 rounded-full ${
                    kpi.positive
                      ? "bg-green-50 text-green-600"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {kpi.change}
                </span>
              </div>
            </div>
          );
        })}
      </section>

      {/* ---------------------------------------------------------- */}
      {/* Two-column: Chart + Integration Status                      */}
      {/* ---------------------------------------------------------- */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* ---------- Weekly Activity Chart (2/3) --------------- */}
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-navy-500">
              Weekly Activity
            </h3>
            {/* Legend */}
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-whatsapp" />
                Messages
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-[#0B1437]" />
                Leads
              </span>
            </div>
          </div>

          {/* Chart area */}
          <div className="flex items-end gap-2 sm:gap-4 h-56">
            {weeklyData.map((d) => (
              <div
                key={d.day}
                className="flex-1 flex flex-col items-center gap-1"
              >
                {/* Bars wrapper */}
                <div className="flex items-end gap-1 w-full h-44">
                  {/* Messages bar */}
                  <div className="flex-1 flex flex-col justify-end h-full">
                    <div
                      className="w-full rounded-t-md bg-whatsapp/80 hover:bg-whatsapp transition-colors relative group"
                      style={{
                        height: `${(d.messages / maxMessages) * 100}%`,
                      }}
                    >
                      {/* Tooltip */}
                      <span className="absolute -top-7 left-1/2 -translate-x-1/2 hidden group-hover:block text-[10px] bg-navy-500 text-white px-1.5 py-0.5 rounded whitespace-nowrap">
                        {fmt(d.messages)}
                      </span>
                    </div>
                  </div>

                  {/* Leads bar */}
                  <div className="flex-1 flex flex-col justify-end h-full">
                    <div
                      className="w-full rounded-t-md bg-[#0B1437]/80 hover:bg-[#0B1437] transition-colors relative group"
                      style={{
                        height: `${(d.leads / maxLeads) * 100}%`,
                      }}
                    >
                      <span className="absolute -top-7 left-1/2 -translate-x-1/2 hidden group-hover:block text-[10px] bg-navy-500 text-white px-1.5 py-0.5 rounded whitespace-nowrap">
                        {d.leads}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Day label */}
                <span className="text-xs text-gray-500 font-medium">
                  {d.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- Integration Status (1/3) ------------------ */}
        <div className="card">
          <h3 className="text-lg font-semibold text-navy-500 mb-4">
            Integration Status
          </h3>

          <div className="space-y-4">
            {integrations.map((item) => {
              const Icon = item.Icon;
              const connected = item.status === "connected";
              return (
                <div
                  key={item.name}
                  className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  {/* Status dot */}
                  <div className="mt-1 flex-shrink-0">
                    <span
                      className={`block w-2.5 h-2.5 rounded-full ${
                        connected ? "bg-green-500" : "bg-red-500"
                      }`}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-navy-400 flex-shrink-0" />
                      <p className="text-sm font-semibold text-navy-500 truncate">
                        {item.name}
                      </p>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5 truncate">
                      {item.detail}
                    </p>
                    <p className="text-xs text-gray-400 truncate">
                      {item.subDetail}
                    </p>
                  </div>

                  {/* Check badge */}
                  {connected && (
                    <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckIcon className="w-3 h-3 text-green-600" />
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- */}
      {/* Recent Activity                                             */}
      {/* ---------------------------------------------------------- */}
      <section className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-navy-500">
            Recent Activity
          </h3>
          <button className="text-sm font-medium text-whatsapp hover:text-whatsapp-dark transition-colors">
            View All
          </button>
        </div>

        <div className="divide-y divide-gray-100">
          {recentActivity.slice(0, 6).map((entry) => {
            const colors =
              activityColors[entry.type] || activityColors.message;

            return (
              <div
                key={entry.id}
                className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
              >
                {/* Type badge */}
                <span
                  className={`flex-shrink-0 mt-0.5 text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full ${colors.bg} ${colors.text}`}
                >
                  {entry.type}
                </span>

                {/* Description */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-navy-500 leading-snug">
                    {entry.description}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {entry.user} &middot; {timeAgo(entry.timestamp)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
