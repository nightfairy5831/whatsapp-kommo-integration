// ===========================================================================
// Mock Data for WhatsApp Business API + AiSensy + Kommo CRM Integration
// ===========================================================================

// ---------------------------------------------------------------------------
// TypeScript Interfaces
// ---------------------------------------------------------------------------

export interface DashboardStats {
  totalLeads: number;
  activeConversations: number;
  campaignsSent: number;
  conversionRate: number;
  messagesThisWeek: number;
  responseRate: number;
  monthlyGrowth: number;
  avgResponseTime: string;
}

export interface WeeklyDataPoint {
  day: string;
  messages: number;
  leads: number;
  conversions: number;
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  email: string;
  status: "new" | "contacted" | "interested" | "negotiation" | "closed";
  source: string;
  assignedTo: string;
  lastMessage: string;
  lastMessageTime: string;
  avatar: string;
  tags: string[];
}

export interface Conversation {
  id: string;
  contactName: string;
  contactPhone: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  status: "active" | "waiting" | "resolved";
  assignedTo: string;
  avatar: string;
}

export interface Message {
  id: string;
  content: string;
  sender: "user" | "contact";
  timestamp: string;
  status: "sent" | "delivered" | "read";
  type: "text" | "template" | "image";
}

export interface Campaign {
  id: string;
  name: string;
  template: string;
  status: "draft" | "scheduled" | "active" | "completed" | "paused";
  sentCount: number;
  deliveredCount: number;
  readCount: number;
  replyCount: number;
  scheduledDate: string;
  createdAt: string;
}

export interface Template {
  id: string;
  name: string;
  category: "marketing" | "utility" | "authentication";
  language: string;
  status: "approved" | "pending" | "rejected";
  content: string;
  variables: string[];
}

export interface Deal {
  id: string;
  contactName: string;
  value: number;
  probability: number;
  assignedTo: string;
  lastActivity: string;
}

export interface PipelineStage {
  id: string;
  name: string;
  color: string;
  deals: Deal[];
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "admin" | "manager" | "advisor";
  status: "online" | "offline" | "away";
  avatar: string;
  activeChats: number;
  closedDeals: number;
  responseTime: string;
}

export interface ActivityLogEntry {
  id: string;
  type: "message" | "lead" | "deal" | "campaign";
  description: string;
  timestamp: string;
  user: string;
}

export interface IntegrationStatus {
  waba: {
    status: string;
    phoneNumber: string;
    qualityRating: string;
    messagingLimit: string;
  };
  aisensy: {
    status: string;
    plan: string;
    templatesApproved: number;
    templatesPending: number;
  };
  kommo: {
    status: string;
    pipeline: string;
    contacts: number;
    lastSync: string;
  };
}

export interface AuditItem {
  id: string;
  category: string;
  item: string;
  status: "ok" | "warning" | "error";
  description: string;
  recommendation: string;
}

// ---------------------------------------------------------------------------
// 1. Dashboard Stats
// ---------------------------------------------------------------------------

export const dashboardStats: DashboardStats = {
  totalLeads: 2847,
  activeConversations: 156,
  campaignsSent: 42,
  conversionRate: 23.5,
  messagesThisWeek: 12450,
  responseRate: 89.2,
  monthlyGrowth: 15.3,
  avgResponseTime: "2.4 min",
};

// ---------------------------------------------------------------------------
// 2. Weekly Chart Data
// ---------------------------------------------------------------------------

export const weeklyData: WeeklyDataPoint[] = [
  { day: "Lun", messages: 1842, leads: 64, conversions: 15 },
  { day: "Mar", messages: 2103, leads: 71, conversions: 18 },
  { day: "Mié", messages: 1756, leads: 58, conversions: 12 },
  { day: "Jue", messages: 1923, leads: 67, conversions: 16 },
  { day: "Vie", messages: 2210, leads: 82, conversions: 21 },
  { day: "Sáb", messages: 1580, leads: 43, conversions: 9 },
  { day: "Dom", messages: 1036, leads: 28, conversions: 6 },
];

// ---------------------------------------------------------------------------
// 3. Contacts
// ---------------------------------------------------------------------------

export const contacts: Contact[] = [
  {
    id: "c-001",
    name: "María García López",
    phone: "+52 55 1234 5678",
    email: "maria.garcia@correo.com",
    status: "interested",
    source: "WhatsApp Ad",
    assignedTo: "Carlos Méndez",
    lastMessage: "Me interesa el plan empresarial, ¿podemos agendar una llamada?",
    lastMessageTime: "2026-03-30T09:15:00Z",
    avatar: "MG",
    tags: ["premium", "empresarial", "CDMX"],
  },
  {
    id: "c-002",
    name: "Roberto Hernández Díaz",
    phone: "+52 33 9876 5432",
    email: "roberto.hd@empresa.mx",
    status: "negotiation",
    source: "Referido",
    assignedTo: "Ana Torres",
    lastMessage: "Revisé la propuesta. Necesito ajustar el presupuesto antes de confirmar.",
    lastMessageTime: "2026-03-30T08:42:00Z",
    avatar: "RH",
    tags: ["corporativo", "Guadalajara", "urgente"],
  },
  {
    id: "c-003",
    name: "Lucía Martínez Soto",
    phone: "+52 81 5555 1234",
    email: "lucia.martinez@outlook.com",
    status: "new",
    source: "Landing Page",
    assignedTo: "Carlos Méndez",
    lastMessage: "Hola, vi su anuncio y quiero más información sobre sus servicios.",
    lastMessageTime: "2026-03-30T10:03:00Z",
    avatar: "LM",
    tags: ["nuevo", "Monterrey"],
  },
  {
    id: "c-004",
    name: "Fernando Ruiz Castillo",
    phone: "+52 55 7788 3344",
    email: "fernando.ruiz@gmail.com",
    status: "contacted",
    source: "WhatsApp Ad",
    assignedTo: "Diana Ríos",
    lastMessage: "Gracias por la información. Lo reviso y les confirmo.",
    lastMessageTime: "2026-03-29T17:30:00Z",
    avatar: "FR",
    tags: ["pyme", "CDMX"],
  },
  {
    id: "c-005",
    name: "Sofía Delgado Vargas",
    phone: "+52 222 6677 8899",
    email: "sofia.delgado@negocio.mx",
    status: "interested",
    source: "Facebook",
    assignedTo: "Ana Torres",
    lastMessage: "¿El plan incluye integración con nuestro CRM actual?",
    lastMessageTime: "2026-03-29T14:20:00Z",
    avatar: "SD",
    tags: ["tecnología", "Puebla", "integración"],
  },
  {
    id: "c-006",
    name: "Andrés Moreno Jiménez",
    phone: "+52 33 2233 4455",
    email: "andres.moreno@corp.com",
    status: "closed",
    source: "Evento",
    assignedTo: "Carlos Méndez",
    lastMessage: "Perfecto, firmamos el contrato mañana. Gracias por todo el apoyo.",
    lastMessageTime: "2026-03-28T11:45:00Z",
    avatar: "AM",
    tags: ["cerrado", "premium", "Guadalajara"],
  },
  {
    id: "c-007",
    name: "Valentina Ortega Peña",
    phone: "+52 55 3344 5566",
    email: "valentina.ortega@mail.com",
    status: "new",
    source: "Instagram",
    assignedTo: "Diana Ríos",
    lastMessage: "Buenas tardes, ¿tienen planes para startups?",
    lastMessageTime: "2026-03-30T07:55:00Z",
    avatar: "VO",
    tags: ["startup", "CDMX", "nuevo"],
  },
  {
    id: "c-008",
    name: "Diego Salazar Mendoza",
    phone: "+52 664 7788 9900",
    email: "diego.salazar@empresa.com",
    status: "negotiation",
    source: "Referido",
    assignedTo: "Ana Torres",
    lastMessage: "Necesitamos incluir 3 líneas adicionales. ¿Cuál sería el costo?",
    lastMessageTime: "2026-03-29T16:10:00Z",
    avatar: "DS",
    tags: ["corporativo", "Tijuana", "expansión"],
  },
  {
    id: "c-009",
    name: "Camila Reyes Fuentes",
    phone: "+52 442 1122 3344",
    email: "camila.reyes@tienda.mx",
    status: "contacted",
    source: "Google Ads",
    assignedTo: "Carlos Méndez",
    lastMessage: "Recibí el catálogo. Tengo algunas preguntas sobre el envío.",
    lastMessageTime: "2026-03-29T12:00:00Z",
    avatar: "CR",
    tags: ["ecommerce", "Querétaro"],
  },
  {
    id: "c-010",
    name: "Javier Navarro Gil",
    phone: "+52 81 4455 6677",
    email: "javier.navarro@industrial.mx",
    status: "interested",
    source: "WhatsApp Ad",
    assignedTo: "Diana Ríos",
    lastMessage: "¿Pueden enviarme casos de éxito de su industria?",
    lastMessageTime: "2026-03-28T15:30:00Z",
    avatar: "JN",
    tags: ["industrial", "Monterrey", "casos-éxito"],
  },
  {
    id: "c-011",
    name: "Isabella Flores Ramírez",
    phone: "+52 55 8899 0011",
    email: "isabella.flores@consultora.com",
    status: "new",
    source: "LinkedIn",
    assignedTo: "Ana Torres",
    lastMessage: "Hola, somos una consultora de 50 empleados y buscamos solución de WhatsApp.",
    lastMessageTime: "2026-03-30T10:30:00Z",
    avatar: "IF",
    tags: ["consultoría", "CDMX", "50+empleados"],
  },
  {
    id: "c-012",
    name: "Emilio Castañeda Vega",
    phone: "+52 999 2233 4455",
    email: "emilio.castaneda@hotel.mx",
    status: "contacted",
    source: "Evento",
    assignedTo: "Diana Ríos",
    lastMessage: "Interesante propuesta. La comparto con mi equipo de dirección.",
    lastMessageTime: "2026-03-28T09:15:00Z",
    avatar: "EC",
    tags: ["hotelería", "Mérida", "turismo"],
  },
  {
    id: "c-013",
    name: "Paula Guerrero Lara",
    phone: "+52 614 5566 7788",
    email: "paula.guerrero@salud.mx",
    status: "interested",
    source: "Referido",
    assignedTo: "Carlos Méndez",
    lastMessage: "Necesitamos agendar citas médicas por WhatsApp. ¿Es posible?",
    lastMessageTime: "2026-03-29T10:45:00Z",
    avatar: "PG",
    tags: ["salud", "Chihuahua", "citas"],
  },
];

// ---------------------------------------------------------------------------
// 4. Conversations
// ---------------------------------------------------------------------------

export const conversations: Conversation[] = [
  {
    id: "conv-001",
    contactName: "María García López",
    contactPhone: "+52 55 1234 5678",
    lastMessage: "Me interesa el plan empresarial, ¿podemos agendar una llamada?",
    timestamp: "2026-03-30T09:15:00Z",
    unread: 2,
    status: "active",
    assignedTo: "Carlos Méndez",
    avatar: "MG",
  },
  {
    id: "conv-002",
    contactName: "Roberto Hernández Díaz",
    contactPhone: "+52 33 9876 5432",
    lastMessage: "Revisé la propuesta. Necesito ajustar el presupuesto antes de confirmar.",
    timestamp: "2026-03-30T08:42:00Z",
    unread: 1,
    status: "active",
    assignedTo: "Ana Torres",
    avatar: "RH",
  },
  {
    id: "conv-003",
    contactName: "Lucía Martínez Soto",
    contactPhone: "+52 81 5555 1234",
    lastMessage: "Hola, vi su anuncio y quiero más información sobre sus servicios.",
    timestamp: "2026-03-30T10:03:00Z",
    unread: 1,
    status: "waiting",
    assignedTo: "Carlos Méndez",
    avatar: "LM",
  },
  {
    id: "conv-004",
    contactName: "Sofía Delgado Vargas",
    contactPhone: "+52 222 6677 8899",
    lastMessage: "¿El plan incluye integración con nuestro CRM actual?",
    timestamp: "2026-03-29T14:20:00Z",
    unread: 0,
    status: "active",
    assignedTo: "Ana Torres",
    avatar: "SD",
  },
  {
    id: "conv-005",
    contactName: "Diego Salazar Mendoza",
    contactPhone: "+52 664 7788 9900",
    lastMessage: "Necesitamos incluir 3 líneas adicionales. ¿Cuál sería el costo?",
    timestamp: "2026-03-29T16:10:00Z",
    unread: 3,
    status: "active",
    assignedTo: "Ana Torres",
    avatar: "DS",
  },
  {
    id: "conv-006",
    contactName: "Valentina Ortega Peña",
    contactPhone: "+52 55 3344 5566",
    lastMessage: "Buenas tardes, ¿tienen planes para startups?",
    timestamp: "2026-03-30T07:55:00Z",
    unread: 1,
    status: "waiting",
    assignedTo: "Diana Ríos",
    avatar: "VO",
  },
  {
    id: "conv-007",
    contactName: "Andrés Moreno Jiménez",
    contactPhone: "+52 33 2233 4455",
    lastMessage: "Perfecto, firmamos el contrato mañana. Gracias por todo el apoyo.",
    timestamp: "2026-03-28T11:45:00Z",
    unread: 0,
    status: "resolved",
    assignedTo: "Carlos Méndez",
    avatar: "AM",
  },
  {
    id: "conv-008",
    contactName: "Isabella Flores Ramírez",
    contactPhone: "+52 55 8899 0011",
    lastMessage: "Hola, somos una consultora de 50 empleados y buscamos solución de WhatsApp.",
    timestamp: "2026-03-30T10:30:00Z",
    unread: 1,
    status: "waiting",
    assignedTo: "Ana Torres",
    avatar: "IF",
  },
  {
    id: "conv-009",
    contactName: "Paula Guerrero Lara",
    contactPhone: "+52 614 5566 7788",
    lastMessage: "Necesitamos agendar citas médicas por WhatsApp. ¿Es posible?",
    timestamp: "2026-03-29T10:45:00Z",
    unread: 0,
    status: "active",
    assignedTo: "Carlos Méndez",
    avatar: "PG",
  },
];

// ---------------------------------------------------------------------------
// 5. Messages (single conversation with María García López)
// ---------------------------------------------------------------------------

export const messages: Message[] = [
  {
    id: "msg-001",
    content: "Hola María, gracias por contactarnos. Soy Carlos de WhatsApp Solutions. ¿En qué puedo ayudarle?",
    sender: "user",
    timestamp: "2026-03-29T15:00:00Z",
    status: "read",
    type: "template",
  },
  {
    id: "msg-002",
    content: "Hola Carlos, buenas tardes. Vi su publicidad y me interesa saber más sobre sus planes de WhatsApp Business para empresas.",
    sender: "contact",
    timestamp: "2026-03-29T15:03:00Z",
    status: "read",
    type: "text",
  },
  {
    id: "msg-003",
    content: "Con gusto, María. Tenemos tres planes principales: Básico, Profesional y Empresarial. ¿Me podría compartir un poco sobre su negocio para recomendarle el más adecuado?",
    sender: "user",
    timestamp: "2026-03-29T15:05:00Z",
    status: "read",
    type: "text",
  },
  {
    id: "msg-004",
    content: "Claro. Tenemos una empresa de distribución de alimentos con 120 empleados. Actualmente manejamos todo por teléfono y correo, pero queremos automatizar la comunicación con nuestros clientes por WhatsApp.",
    sender: "contact",
    timestamp: "2026-03-29T15:10:00Z",
    status: "read",
    type: "text",
  },
  {
    id: "msg-005",
    content: "Excelente, para su caso le recomiendo el Plan Empresarial. Incluye mensajería masiva, chatbot con IA, integración con CRM y reportes avanzados. Le envío la ficha técnica.",
    sender: "user",
    timestamp: "2026-03-29T15:12:00Z",
    status: "read",
    type: "text",
  },
  {
    id: "msg-006",
    content: "📋 Plan Empresarial - WhatsApp Business API\n\n• Mensajes ilimitados\n• Hasta 50 agentes simultáneos\n• Chatbot con IA integrada\n• CRM Kommo incluido\n• Campañas masivas\n• Soporte prioritario 24/7\n\nInversión: $15,900 MXN/mes",
    sender: "user",
    timestamp: "2026-03-29T15:13:00Z",
    status: "read",
    type: "image",
  },
  {
    id: "msg-007",
    content: "Se ve muy completo. ¿El chatbot puede manejar pedidos automáticamente?",
    sender: "contact",
    timestamp: "2026-03-29T15:20:00Z",
    status: "read",
    type: "text",
  },
  {
    id: "msg-008",
    content: "Sí, el chatbot puede recibir pedidos, confirmar disponibilidad en tiempo real y enviar actualizaciones de entrega automáticamente. Se conecta directamente con su sistema de inventario.",
    sender: "user",
    timestamp: "2026-03-29T15:22:00Z",
    status: "read",
    type: "text",
  },
  {
    id: "msg-009",
    content: "Muy bien. Voy a platicarlo con mi socio esta noche y mañana les confirmo.",
    sender: "contact",
    timestamp: "2026-03-29T15:25:00Z",
    status: "read",
    type: "text",
  },
  {
    id: "msg-010",
    content: "Perfecto, María. Quedo atento. Si tiene cualquier duda adicional, no dude en escribirme. ¡Que tenga excelente tarde!",
    sender: "user",
    timestamp: "2026-03-29T15:26:00Z",
    status: "read",
    type: "text",
  },
  {
    id: "msg-011",
    content: "Buenos días Carlos. Ya hablé con mi socio y estamos muy interesados. Me interesa el plan empresarial, ¿podemos agendar una llamada?",
    sender: "contact",
    timestamp: "2026-03-30T09:12:00Z",
    status: "read",
    type: "text",
  },
  {
    id: "msg-012",
    content: "¡Excelente noticia, María! Claro que sí. ¿Le funcionaría hoy a las 3:00 PM o mañana a las 10:00 AM?",
    sender: "user",
    timestamp: "2026-03-30T09:15:00Z",
    status: "delivered",
    type: "text",
  },
];

// ---------------------------------------------------------------------------
// 6. Campaigns
// ---------------------------------------------------------------------------

export const campaigns: Campaign[] = [
  {
    id: "camp-001",
    name: "Promoción Semana Santa 2026",
    template: "promo_semana_santa",
    status: "active",
    sentCount: 4500,
    deliveredCount: 4320,
    readCount: 3150,
    replyCount: 420,
    scheduledDate: "2026-03-28T09:00:00Z",
    createdAt: "2026-03-25T14:00:00Z",
  },
  {
    id: "camp-002",
    name: "Seguimiento Leads Marzo",
    template: "seguimiento_lead",
    status: "completed",
    sentCount: 1200,
    deliveredCount: 1150,
    readCount: 890,
    replyCount: 234,
    scheduledDate: "2026-03-20T10:00:00Z",
    createdAt: "2026-03-18T16:30:00Z",
  },
  {
    id: "camp-003",
    name: "Lanzamiento Producto Q2",
    template: "lanzamiento_producto",
    status: "scheduled",
    sentCount: 0,
    deliveredCount: 0,
    readCount: 0,
    replyCount: 0,
    scheduledDate: "2026-04-01T08:00:00Z",
    createdAt: "2026-03-29T11:00:00Z",
  },
  {
    id: "camp-004",
    name: "Encuesta Satisfacción Clientes",
    template: "encuesta_satisfaccion",
    status: "completed",
    sentCount: 3200,
    deliveredCount: 3050,
    readCount: 2100,
    replyCount: 1580,
    scheduledDate: "2026-03-15T09:00:00Z",
    createdAt: "2026-03-12T10:00:00Z",
  },
  {
    id: "camp-005",
    name: "Recordatorio Pago Abril",
    template: "recordatorio_pago",
    status: "draft",
    sentCount: 0,
    deliveredCount: 0,
    readCount: 0,
    replyCount: 0,
    scheduledDate: "2026-04-03T08:00:00Z",
    createdAt: "2026-03-30T08:00:00Z",
  },
  {
    id: "camp-006",
    name: "Webinar Transformación Digital",
    template: "invitacion_webinar",
    status: "paused",
    sentCount: 800,
    deliveredCount: 760,
    readCount: 520,
    replyCount: 95,
    scheduledDate: "2026-03-27T14:00:00Z",
    createdAt: "2026-03-24T09:00:00Z",
  },
  {
    id: "camp-007",
    name: "Re-engagement Clientes Inactivos",
    template: "reengagement_cliente",
    status: "active",
    sentCount: 2100,
    deliveredCount: 1980,
    readCount: 1340,
    replyCount: 312,
    scheduledDate: "2026-03-29T10:00:00Z",
    createdAt: "2026-03-26T15:00:00Z",
  },
];

// ---------------------------------------------------------------------------
// 7. Templates
// ---------------------------------------------------------------------------

export const templates: Template[] = [
  {
    id: "tpl-001",
    name: "promo_semana_santa",
    category: "marketing",
    language: "es_MX",
    status: "approved",
    content:
      "Hola {{1}}, ¡aprovecha nuestra promoción de Semana Santa! 🌴 Obtén un {{2}}% de descuento en todos nuestros planes hasta el {{3}}. Responde PROMO para más información.",
    variables: ["nombre_cliente", "porcentaje_descuento", "fecha_limite"],
  },
  {
    id: "tpl-002",
    name: "seguimiento_lead",
    category: "utility",
    language: "es_MX",
    status: "approved",
    content:
      "Hola {{1}}, soy {{2}} de WhatsApp Solutions. Hace unos días conversamos sobre nuestros servicios. ¿Tuvo oportunidad de revisar la propuesta? Estoy a sus órdenes para resolver cualquier duda.",
    variables: ["nombre_cliente", "nombre_asesor"],
  },
  {
    id: "tpl-003",
    name: "lanzamiento_producto",
    category: "marketing",
    language: "es_MX",
    status: "approved",
    content:
      "{{1}}, tenemos algo nuevo para ti. 🚀 Presentamos {{2}}: la solución que tu negocio necesita. Agenda tu demo gratuita aquí: {{3}}",
    variables: ["nombre_cliente", "nombre_producto", "link_demo"],
  },
  {
    id: "tpl-004",
    name: "recordatorio_pago",
    category: "utility",
    language: "es_MX",
    status: "pending",
    content:
      "Estimado/a {{1}}, le recordamos que su factura por ${{2}} MXN vence el {{3}}. Puede realizar su pago en: {{4}}. Si ya realizó el pago, ignore este mensaje.",
    variables: ["nombre_cliente", "monto", "fecha_vencimiento", "link_pago"],
  },
  {
    id: "tpl-005",
    name: "codigo_verificacion",
    category: "authentication",
    language: "es_MX",
    status: "approved",
    content: "Tu código de verificación es: {{1}}. No compartas este código con nadie. Expira en 10 minutos.",
    variables: ["codigo"],
  },
  {
    id: "tpl-006",
    name: "encuesta_satisfaccion",
    category: "utility",
    language: "es_MX",
    status: "approved",
    content:
      "Hola {{1}}, tu opinión es muy importante para nosotros. 📝 ¿Podrías responder nuestra breve encuesta de satisfacción? Solo toma 2 minutos: {{2}}. ¡Gracias!",
    variables: ["nombre_cliente", "link_encuesta"],
  },
  {
    id: "tpl-007",
    name: "invitacion_webinar",
    category: "marketing",
    language: "es_MX",
    status: "rejected",
    content:
      "{{1}}, ¡estás invitado/a! 🎓 Webinar GRATIS: \"{{2}}\" el {{3}} a las {{4}}. Regístrate ahora: {{5}}. ¡Cupos limitados!",
    variables: ["nombre_cliente", "titulo_webinar", "fecha", "hora", "link_registro"],
  },
];

// ---------------------------------------------------------------------------
// 8. Pipeline Stages
// ---------------------------------------------------------------------------

export const pipelineStages: PipelineStage[] = [
  {
    id: "stage-001",
    name: "Nuevo Lead",
    color: "#6366F1",
    deals: [
      {
        id: "deal-001",
        contactName: "Lucía Martínez Soto",
        value: 8500,
        probability: 10,
        assignedTo: "Carlos Méndez",
        lastActivity: "2026-03-30T10:03:00Z",
      },
      {
        id: "deal-002",
        contactName: "Valentina Ortega Peña",
        value: 5200,
        probability: 10,
        assignedTo: "Diana Ríos",
        lastActivity: "2026-03-30T07:55:00Z",
      },
      {
        id: "deal-003",
        contactName: "Isabella Flores Ramírez",
        value: 22000,
        probability: 15,
        assignedTo: "Ana Torres",
        lastActivity: "2026-03-30T10:30:00Z",
      },
    ],
  },
  {
    id: "stage-002",
    name: "Contactado",
    color: "#3B82F6",
    deals: [
      {
        id: "deal-004",
        contactName: "Fernando Ruiz Castillo",
        value: 9800,
        probability: 25,
        assignedTo: "Diana Ríos",
        lastActivity: "2026-03-29T17:30:00Z",
      },
      {
        id: "deal-005",
        contactName: "Camila Reyes Fuentes",
        value: 12300,
        probability: 30,
        assignedTo: "Carlos Méndez",
        lastActivity: "2026-03-29T12:00:00Z",
      },
      {
        id: "deal-006",
        contactName: "Emilio Castañeda Vega",
        value: 35000,
        probability: 20,
        assignedTo: "Diana Ríos",
        lastActivity: "2026-03-28T09:15:00Z",
      },
    ],
  },
  {
    id: "stage-003",
    name: "Calificado",
    color: "#10B981",
    deals: [
      {
        id: "deal-007",
        contactName: "Sofía Delgado Vargas",
        value: 18500,
        probability: 50,
        assignedTo: "Ana Torres",
        lastActivity: "2026-03-29T14:20:00Z",
      },
      {
        id: "deal-008",
        contactName: "Javier Navarro Gil",
        value: 27000,
        probability: 45,
        assignedTo: "Diana Ríos",
        lastActivity: "2026-03-28T15:30:00Z",
      },
    ],
  },
  {
    id: "stage-004",
    name: "Propuesta",
    color: "#F59E0B",
    deals: [
      {
        id: "deal-009",
        contactName: "María García López",
        value: 15900,
        probability: 65,
        assignedTo: "Carlos Méndez",
        lastActivity: "2026-03-30T09:15:00Z",
      },
      {
        id: "deal-010",
        contactName: "Paula Guerrero Lara",
        value: 21000,
        probability: 60,
        assignedTo: "Carlos Méndez",
        lastActivity: "2026-03-29T10:45:00Z",
      },
    ],
  },
  {
    id: "stage-005",
    name: "Negociación",
    color: "#EF4444",
    deals: [
      {
        id: "deal-011",
        contactName: "Roberto Hernández Díaz",
        value: 42000,
        probability: 75,
        assignedTo: "Ana Torres",
        lastActivity: "2026-03-30T08:42:00Z",
      },
      {
        id: "deal-012",
        contactName: "Diego Salazar Mendoza",
        value: 38500,
        probability: 70,
        assignedTo: "Ana Torres",
        lastActivity: "2026-03-29T16:10:00Z",
      },
    ],
  },
  {
    id: "stage-006",
    name: "Cerrado Ganado",
    color: "#22C55E",
    deals: [
      {
        id: "deal-013",
        contactName: "Andrés Moreno Jiménez",
        value: 29500,
        probability: 100,
        assignedTo: "Carlos Méndez",
        lastActivity: "2026-03-28T11:45:00Z",
      },
      {
        id: "deal-014",
        contactName: "Gabriela Pineda Solís",
        value: 18000,
        probability: 100,
        assignedTo: "Ana Torres",
        lastActivity: "2026-03-26T14:00:00Z",
      },
      {
        id: "deal-015",
        contactName: "Martín Aguirre Rojas",
        value: 52000,
        probability: 100,
        assignedTo: "Diana Ríos",
        lastActivity: "2026-03-24T10:30:00Z",
      },
    ],
  },
  {
    id: "stage-007",
    name: "Cerrado Perdido",
    color: "#94A3B8",
    deals: [
      {
        id: "deal-016",
        contactName: "Ricardo Vázquez Luna",
        value: 14000,
        probability: 0,
        assignedTo: "Carlos Méndez",
        lastActivity: "2026-03-22T16:00:00Z",
      },
      {
        id: "deal-017",
        contactName: "Alejandra Domínguez Torres",
        value: 9200,
        probability: 0,
        assignedTo: "Diana Ríos",
        lastActivity: "2026-03-20T11:30:00Z",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// 9. Team Members
// ---------------------------------------------------------------------------

export const teamMembers: TeamMember[] = [
  {
    id: "tm-001",
    name: "Carlos Méndez",
    email: "carlos.mendez@empresa.mx",
    role: "admin",
    status: "online",
    avatar: "CM",
    activeChats: 12,
    closedDeals: 34,
    responseTime: "1.8 min",
  },
  {
    id: "tm-002",
    name: "Ana Torres",
    email: "ana.torres@empresa.mx",
    role: "manager",
    status: "online",
    avatar: "AT",
    activeChats: 18,
    closedDeals: 41,
    responseTime: "2.1 min",
  },
  {
    id: "tm-003",
    name: "Diana Ríos",
    email: "diana.rios@empresa.mx",
    role: "advisor",
    status: "online",
    avatar: "DR",
    activeChats: 15,
    closedDeals: 28,
    responseTime: "2.7 min",
  },
  {
    id: "tm-004",
    name: "Miguel Sánchez",
    email: "miguel.sanchez@empresa.mx",
    role: "advisor",
    status: "away",
    avatar: "MS",
    activeChats: 8,
    closedDeals: 22,
    responseTime: "3.4 min",
  },
  {
    id: "tm-005",
    name: "Laura Fernández",
    email: "laura.fernandez@empresa.mx",
    role: "advisor",
    status: "offline",
    avatar: "LF",
    activeChats: 0,
    closedDeals: 19,
    responseTime: "2.9 min",
  },
  {
    id: "tm-006",
    name: "Eduardo Ramírez",
    email: "eduardo.ramirez@empresa.mx",
    role: "manager",
    status: "online",
    avatar: "ER",
    activeChats: 10,
    closedDeals: 37,
    responseTime: "1.5 min",
  },
];

// ---------------------------------------------------------------------------
// 10. Activity Log
// ---------------------------------------------------------------------------

export const recentActivity: ActivityLogEntry[] = [
  {
    id: "act-001",
    type: "message",
    description: "María García López envió un mensaje en la conversación activa.",
    timestamp: "2026-03-30T10:15:00Z",
    user: "Carlos Méndez",
  },
  {
    id: "act-002",
    type: "lead",
    description: "Nuevo lead capturado: Isabella Flores Ramírez desde LinkedIn.",
    timestamp: "2026-03-30T10:30:00Z",
    user: "Sistema",
  },
  {
    id: "act-003",
    type: "deal",
    description: "Deal de Roberto Hernández movido a etapa Negociación ($42,000 MXN).",
    timestamp: "2026-03-30T08:50:00Z",
    user: "Ana Torres",
  },
  {
    id: "act-004",
    type: "campaign",
    description: "Campaña 'Promoción Semana Santa 2026' alcanzó 4,500 mensajes enviados.",
    timestamp: "2026-03-30T09:00:00Z",
    user: "Sistema",
  },
  {
    id: "act-005",
    type: "deal",
    description: "Deal cerrado ganado: Andrés Moreno Jiménez por $29,500 MXN.",
    timestamp: "2026-03-28T11:50:00Z",
    user: "Carlos Méndez",
  },
  {
    id: "act-006",
    type: "message",
    description: "Diego Salazar Mendoza solicitó cotización para 3 líneas adicionales.",
    timestamp: "2026-03-29T16:10:00Z",
    user: "Ana Torres",
  },
  {
    id: "act-007",
    type: "lead",
    description: "Lead Valentina Ortega Peña asignado a Diana Ríos automáticamente.",
    timestamp: "2026-03-30T07:56:00Z",
    user: "Sistema",
  },
  {
    id: "act-008",
    type: "campaign",
    description: "Campaña 'Webinar Transformación Digital' pausada por límite de envíos.",
    timestamp: "2026-03-27T15:30:00Z",
    user: "Eduardo Ramírez",
  },
  {
    id: "act-009",
    type: "deal",
    description: "Deal perdido: Ricardo Vázquez Luna - eligió competidor.",
    timestamp: "2026-03-22T16:05:00Z",
    user: "Carlos Méndez",
  },
  {
    id: "act-010",
    type: "message",
    description: "Plantilla 'recordatorio_pago' enviada para revisión de Meta.",
    timestamp: "2026-03-30T08:00:00Z",
    user: "Eduardo Ramírez",
  },
];

// ---------------------------------------------------------------------------
// 11. Integration Status
// ---------------------------------------------------------------------------

export const integrationStatus: IntegrationStatus = {
  waba: {
    status: "connected",
    phoneNumber: "+52 55 1000 2000",
    qualityRating: "Alta",
    messagingLimit: "100K mensajes/día",
  },
  aisensy: {
    status: "connected",
    plan: "Enterprise",
    templatesApproved: 18,
    templatesPending: 3,
  },
  kommo: {
    status: "connected",
    pipeline: "Ventas WhatsApp",
    contacts: 2847,
    lastSync: "2026-03-30T10:00:00Z",
  },
};

// ---------------------------------------------------------------------------
// 12. Audit Items
// ---------------------------------------------------------------------------

export const auditItems: AuditItem[] = [
  {
    id: "audit-001",
    category: "WhatsApp Business API",
    item: "Calidad del número",
    status: "ok",
    description: "El número de WhatsApp Business tiene calificación Alta con límite de 100K mensajes/día.",
    recommendation: "Mantener tasa de bloqueo por debajo del 1% para conservar la calificación.",
  },
  {
    id: "audit-002",
    category: "Plantillas",
    item: "Plantilla rechazada",
    status: "error",
    description: "La plantilla 'invitacion_webinar' fue rechazada por Meta por uso de lenguaje promocional excesivo.",
    recommendation:
      "Revisar las políticas de plantillas de WhatsApp Business y reenviar con contenido ajustado. Evitar uso de mayúsculas y signos de exclamación múltiples.",
  },
  {
    id: "audit-003",
    category: "Plantillas",
    item: "Plantillas pendientes",
    status: "warning",
    description: "Hay 3 plantillas pendientes de aprobación, incluyendo 'recordatorio_pago' que lleva 48 horas en revisión.",
    recommendation:
      "Enviar plantillas para aprobación con al menos 5 días hábiles de anticipación. Contactar soporte de Meta si superan las 72 horas.",
  },
  {
    id: "audit-004",
    category: "CRM Kommo",
    item: "Sincronización de contactos",
    status: "ok",
    description: "Los 2,847 contactos están sincronizados correctamente entre WhatsApp y Kommo CRM.",
    recommendation: "Verificar la sincronización semanalmente para detectar discrepancias.",
  },
  {
    id: "audit-005",
    category: "Rendimiento",
    item: "Tiempo de respuesta elevado",
    status: "warning",
    description:
      "El asesor Miguel Sánchez tiene un tiempo de respuesta promedio de 3.4 minutos, superior al objetivo de 3 minutos.",
    recommendation:
      "Revisar la carga de trabajo del asesor y considerar redistribución de chats activos. Implementar respuestas rápidas predefinidas.",
  },
  {
    id: "audit-006",
    category: "Campañas",
    item: "Campaña pausada",
    status: "warning",
    description: "La campaña 'Webinar Transformación Digital' fue pausada por alcanzar el límite de envíos del plan.",
    recommendation:
      "Evaluar upgrade del plan AiSensy o segmentar mejor las audiencias para optimizar el uso de mensajes disponibles.",
  },
  {
    id: "audit-007",
    category: "Seguridad",
    item: "Autenticación de dos factores",
    status: "ok",
    description: "Todos los miembros del equipo tienen 2FA habilitado en sus cuentas.",
    recommendation: "Realizar auditoría trimestral de accesos y permisos de usuario.",
  },
  {
    id: "audit-008",
    category: "Rendimiento",
    item: "Tasa de lectura de campañas",
    status: "ok",
    description: "La tasa promedio de lectura de campañas es del 68.7%, por encima del benchmark de la industria (45%).",
    recommendation: "Continuar con la estrategia actual de segmentación y personalización de mensajes.",
  },
];
