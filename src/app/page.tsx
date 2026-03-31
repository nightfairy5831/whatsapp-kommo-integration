"use client";

import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  CampaignIcon,
  ContactsIcon,
  InboxIcon,
  PipelineIcon,
  TeamIcon,
  ZapIcon,
  SendIcon,
  ArrowRightIcon,
  WhatsAppIcon,
  CheckIcon,
  ChartIcon,
  ShieldIcon,
} from "@/components/Icons";

/* ------------------------------------------------------------------ */
/*  HERO                                                               */
/* ------------------------------------------------------------------ */
function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-hero min-h-[100vh] flex items-center"
    >
      {/* Decorative blobs */}
      <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-whatsapp/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-15%] right-[-8%] w-[600px] h-[600px] rounded-full bg-whatsapp-dark/15 blur-[140px] pointer-events-none" />
      <div className="absolute top-[20%] right-[15%] w-[300px] h-[300px] rounded-full bg-white/5 blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 lg:pt-32 lg:pb-28 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Copy */}
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white/90 text-xs font-medium px-4 py-2 rounded-full mb-8 border border-white/10">
              <ShieldIcon className="w-3.5 h-3.5 text-whatsapp" />
              WhatsApp Business API Oficial
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.1] text-white mb-6 tracking-tight">
              Conecta tu WhatsApp{"\u00A0"}Business con{" "}
              <span className="gradient-text inline-block">Kommo CRM</span>
            </h1>

            <p className="text-base sm:text-lg text-white/70 leading-relaxed mb-10 max-w-lg">
              Integraci&oacute;n profesional de WhatsApp Business API con AiSensy
              y Kommo CRM. Gestiona campa&ntilde;as, conversaciones y leads desde
              una sola plataforma.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#cta" className="btn-gradient text-base px-8 py-3.5 gap-2.5 shadow-lg shadow-whatsapp/20">
                Comenzar Ahora
                <ArrowRightIcon className="w-4 h-4" />
              </a>
              <a
                href="#proceso"
                className="btn-gradient-navy text-base px-8 py-3.5 border border-white/20 gap-2.5"
              >
                Ver Demo
              </a>
            </div>

            {/* Social proof */}
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 border-navy-500 bg-gradient-to-br from-whatsapp/40 to-whatsapp-dark/60"
                  />
                ))}
              </div>
              <p className="text-white/60 text-sm">
                <span className="text-white font-semibold">+150</span> empresas
                ya conectadas
              </p>
            </div>
          </div>

          {/* Right - Dashboard Image + Floating Cards */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Main image container */}
            <div className="relative w-full max-w-lg">
              <div className="rounded-2xl overflow-hidden shadow-2xl shadow-black/30 border border-white/10">
                <Image
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
                  alt="Dashboard de WhatsConnect - Panel de control de ventas y leads"
                  width={800}
                  height={500}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>

              {/* Floating card - Leads */}
              <div className="absolute -left-6 top-8 sm:-left-10 bg-white/95 backdrop-blur-md rounded-xl px-4 py-3 shadow-xl shadow-black/10 border border-gray-100 animate-float-slow">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-whatsapp to-whatsapp-dark flex items-center justify-center text-white">
                    <ContactsIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Leads Nuevos</p>
                    <p className="text-lg font-bold text-navy-500">+2,847</p>
                  </div>
                </div>
              </div>

              {/* Floating card - Response Rate */}
              <div className="absolute -right-4 bottom-12 sm:-right-8 bg-white/95 backdrop-blur-md rounded-xl px-4 py-3 shadow-xl shadow-black/10 border border-gray-100 animate-float-slower">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-navy-400 to-navy-500 flex items-center justify-center text-white">
                    <ChartIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Tasa Respuesta</p>
                    <p className="text-lg font-bold text-navy-500">89%</p>
                  </div>
                </div>
              </div>

              {/* Small WhatsApp notification badge */}
              <div className="absolute top-[-12px] right-6 bg-whatsapp text-white rounded-full px-3 py-1.5 shadow-lg shadow-whatsapp/30 flex items-center gap-1.5 text-xs font-semibold">
                <WhatsAppIcon className="w-3.5 h-3.5" />
                Conectado
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#f8f9fc] to-transparent" />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  INTEGRATION PARTNERS                                               */
/* ------------------------------------------------------------------ */
const integrations = [
  {
    name: "Meta Business",
    subtitle: "WABA",
    description:
      "WhatsApp Business API oficial a trav\u00e9s de Meta Business Platform para mensajer\u00eda confiable y escalable.",
    color: "from-blue-500 to-blue-600",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.93 3.78-3.93 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 008.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
      </svg>
    ),
  },
  {
    name: "AiSensy",
    subtitle: "BSP",
    description:
      "Business Solution Provider certificado para env\u00edo de templates, gesti\u00f3n de conversaciones y automatizaci\u00f3n.",
    color: "from-whatsapp to-whatsapp-dark",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
      </svg>
    ),
  },
  {
    name: "Kommo CRM",
    subtitle: "CRM",
    description:
      "CRM conversacional que centraliza leads, pipeline de ventas y seguimiento de clientes en tiempo real.",
    color: "from-indigo-500 to-violet-600",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

function IntegrationSection() {
  return (
    <section id="integraciones" className="py-24 lg:py-32 bg-[#f8f9fc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-whatsapp mb-3">
            Ecosistema Conectado
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-500 mb-4">
            Integraci&oacute;n{" "}
            <span className="gradient-text">Completa</span>
          </h2>
          <p className="text-gray-500 leading-relaxed">
            Tres plataformas poderosas trabajando juntas para automatizar tu
            comunicaci&oacute;n y maximizar conversiones.
          </p>
        </div>

        {/* Cards + Flow */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 relative">
          {/* Connector lines (desktop) */}
          <div className="hidden md:block absolute top-1/2 left-[33.33%] w-[33.33%] h-0.5 -translate-y-1/2 z-0">
            <div className="w-full h-full bg-gradient-to-r from-blue-300 via-whatsapp/50 to-indigo-300 rounded-full" />
          </div>

          {integrations.map((item, idx) => (
            <div key={idx} className="relative z-10">
              <div className="card group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center h-full flex flex-col items-center">
                {/* Icon */}
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  {item.icon}
                </div>

                {/* Badge */}
                <span className="inline-block text-[10px] font-bold tracking-widest uppercase bg-gray-100 text-gray-500 rounded-full px-3 py-1 mb-3">
                  {item.subtitle}
                </span>

                <h3 className="text-xl font-bold text-navy-500 mb-2">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Arrow between cards (desktop) */}
              {idx < integrations.length - 1 && (
                <div className="hidden md:flex absolute top-1/2 -right-4 lg:-right-5 -translate-y-1/2 z-20 w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-white shadow-md border border-gray-100 items-center justify-center text-whatsapp">
                  <ArrowRightIcon className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  FEATURES                                                           */
/* ------------------------------------------------------------------ */
const features = [
  {
    icon: CampaignIcon,
    title: "Campa\u00f1as WhatsApp",
    description:
      "Env\u00eda campa\u00f1as masivas a trav\u00e9s de templates aprobados por Meta. Segmenta audiencias, programa env\u00edos y monitorea resultados en tiempo real.",
  },
  {
    icon: ContactsIcon,
    title: "CRM Integrado",
    description:
      "Sincronizaci\u00f3n autom\u00e1tica de leads con Kommo CRM. Cada conversaci\u00f3n crea o actualiza contactos sin intervenci\u00f3n manual.",
  },
  {
    icon: InboxIcon,
    title: "Inbox Unificado",
    description:
      "Todas las conversaciones de WhatsApp en un solo lugar. Responde, etiqueta y asigna chats a tu equipo de forma eficiente.",
  },
  {
    icon: PipelineIcon,
    title: "Pipeline de Ventas",
    description:
      "Pipeline visual estilo Kanban sincronizado con Kommo. Arrastra leads entre etapas y nunca pierdas una oportunidad.",
  },
  {
    icon: TeamIcon,
    title: "Multiusuario",
    description:
      "Roles, permisos y distribuci\u00f3n inteligente de conversaciones. Cada asesor ve solo lo que le corresponde.",
  },
  {
    icon: ZapIcon,
    title: "Automatizaci\u00f3n",
    description:
      "Flujos automatizados de asignaci\u00f3n de leads, respuestas autom\u00e1ticas y acciones basadas en el comportamiento del contacto.",
  },
];

function FeaturesSection() {
  return (
    <section id="funcionalidades" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-whatsapp mb-3">
            Funcionalidades
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-500 mb-4">
            Todo lo que{" "}
            <span className="gradient-text">necesitas</span>
          </h2>
          <p className="text-gray-500 leading-relaxed">
            Herramientas dise&ntilde;adas para equipos de ventas que quieren
            aprovechar WhatsApp al m&aacute;ximo.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="group relative rounded-2xl bg-white border border-gray-100 p-7 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-whatsapp/20"
              >
                {/* Subtle gradient glow on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-whatsapp/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-whatsapp/10 to-whatsapp-dark/10 flex items-center justify-center text-whatsapp mb-5 group-hover:from-whatsapp group-hover:to-whatsapp-dark group-hover:text-white transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-navy-500 mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  HOW IT WORKS                                                       */
/* ------------------------------------------------------------------ */
const steps = [
  {
    num: "01",
    icon: SendIcon,
    title: "Env\u00edo de Template",
    description:
      "Selecciona un template aprobado por Meta, elige tu audiencia y lanza la campa\u00f1a desde el dashboard.",
  },
  {
    num: "02",
    icon: InboxIcon,
    title: "Recepci\u00f3n de Respuesta",
    description:
      "Las respuestas llegan al inbox unificado en tiempo real gracias al webhook de AiSensy.",
  },
  {
    num: "03",
    icon: TeamIcon,
    title: "Derivaci\u00f3n a Asesor",
    description:
      "El sistema asigna autom\u00e1ticamente la conversaci\u00f3n al asesor disponible seg\u00fan reglas configuradas.",
  },
  {
    num: "04",
    icon: ContactsIcon,
    title: "Registro en CRM",
    description:
      "El lead y toda la interacci\u00f3n se sincronizan autom\u00e1ticamente con Kommo CRM para seguimiento.",
  },
];

function HowItWorksSection() {
  return (
    <section id="proceso" className="py-24 lg:py-32 bg-[#f8f9fc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-whatsapp mb-3">
            Proceso
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-500 mb-4">
            &iquest;C&oacute;mo{" "}
            <span className="gradient-text">Funciona?</span>
          </h2>
          <p className="text-gray-500 leading-relaxed">
            De la campa&ntilde;a al cierre de venta en cuatro simples pasos.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connector line (desktop) */}
          <div className="hidden md:block absolute top-[3.5rem] left-[12.5%] w-[75%] h-0.5 z-0">
            <div className="w-full h-full bg-gradient-to-r from-whatsapp/30 via-whatsapp/60 to-whatsapp/30 rounded-full" />
            {/* Animated dots */}
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-2 h-2 rounded-full bg-whatsapp/60" />
            <div className="absolute top-1/2 left-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-whatsapp/60" />
            <div className="absolute top-1/2 left-3/4 -translate-y-1/2 w-2 h-2 rounded-full bg-whatsapp/60" />
          </div>

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="relative z-10 text-center flex flex-col items-center">
                {/* Numbered circle */}
                <div className="relative mb-6">
                  <div className="w-[4.5rem] h-[4.5rem] rounded-full bg-white shadow-lg border-2 border-whatsapp/20 flex items-center justify-center transition-all duration-300 hover:border-whatsapp hover:shadow-whatsapp/10 hover:shadow-xl group">
                    <Icon className="w-6 h-6 text-whatsapp" />
                  </div>
                  {/* Step number badge */}
                  <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-gradient-to-br from-whatsapp to-whatsapp-dark text-white text-xs font-bold flex items-center justify-center shadow-md">
                    {step.num}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-navy-500 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed max-w-[240px]">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  STATS                                                              */
/* ------------------------------------------------------------------ */
const stats = [
  { value: "2,847+", label: "Leads Generados" },
  { value: "42+", label: "Campa\u00f1as Enviadas" },
  { value: "89%", label: "Tasa de Respuesta" },
  { value: "23.5%", label: "Conversi\u00f3n" },
];

function StatsSection() {
  return (
    <section className="relative py-24 lg:py-28 bg-navy-500 overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full bg-whatsapp/5 blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] rounded-full bg-whatsapp-dark/8 blur-[80px] translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <p className="text-4xl sm:text-5xl lg:text-6xl font-extrabold gradient-text mb-2 tracking-tight">
                {stat.value}
              </p>
              <p className="text-white/60 text-sm sm:text-base font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CTA                                                                */
/* ------------------------------------------------------------------ */
function CTASection() {
  return (
    <section id="cta" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-hero px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-whatsapp/10 blur-[100px] translate-x-1/3 -translate-y-1/3 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[250px] h-[250px] rounded-full bg-white/5 blur-[80px] -translate-x-1/4 translate-y-1/4 pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white/90 text-xs font-medium px-4 py-2 rounded-full mb-6 border border-white/10">
              <WhatsAppIcon className="w-3.5 h-3.5 text-whatsapp" />
              Comienza hoy mismo
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
              &iquest;Listo para escalar{" "}
              <span className="gradient-text">tu negocio?</span>
            </h2>

            <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-10 max-w-lg mx-auto">
              Combina el poder de WhatsApp Business API con la gesti&oacute;n
              inteligente de Kommo CRM. M&aacute;s leads, mejores conversiones,
              menos esfuerzo.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#contacto"
                className="btn-gradient text-base px-8 py-3.5 gap-2.5 shadow-lg shadow-whatsapp/20"
              >
                Solicitar Demo
                <ArrowRightIcon className="w-4 h-4" />
              </a>
              <a
                href="#contacto"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg font-semibold text-white transition-all duration-300 hover:bg-white/10 border border-white/25 gap-2.5"
              >
                Contactar
              </a>
            </div>

            {/* Trust signals */}
            <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-white/50 text-xs font-medium">
              <span className="flex items-center gap-1.5">
                <CheckIcon className="w-3.5 h-3.5 text-whatsapp" />
                Sin tarjeta de cr&eacute;dito
              </span>
              <span className="flex items-center gap-1.5">
                <CheckIcon className="w-3.5 h-3.5 text-whatsapp" />
                Setup en 24 horas
              </span>
              <span className="flex items-center gap-1.5">
                <CheckIcon className="w-3.5 h-3.5 text-whatsapp" />
                Soporte dedicado
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <IntegrationSection />
        <FeaturesSection />
        <HowItWorksSection />
        <StatsSection />
        <CTASection />
      </main>
      <Footer />

      {/* Floating animation keyframes (inline for self-containment) */}
      <style jsx global>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes float-slower {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .animate-float-slow {
          animation: float-slow 4s ease-in-out infinite;
        }
        .animate-float-slower {
          animation: float-slower 5s ease-in-out infinite 0.5s;
        }
      `}</style>
    </>
  );
}
