export type ValidationStatus =
  | "verificado"
  | "pendente";

export type CategoryId =
  | "matricula"
  | "financeiro"
  | "documentacao"
  | "requerimentos"
  | "provas"
  | "coordenacao"
  | "biblioteca"
  | "tecnologia"
  | "atendimento"
  | "carreira";

export interface Category {
  id: CategoryId;
  title: string;
  tagline: string;
  description: string;
  icon: IconName;
}

export interface LinkItem {
  label: string;
  url: string;
}

export interface OfficialLink extends LinkItem {
  system?: string;
}

export interface Channel {
  kind: "telefone" | "email" | "whatsapp" | "presencial" | "agendamento" | "portal" | "site";
  label: string;
  value: string;
  href?: string;
  status?: ValidationStatus;
  note?: string;
}

export interface Responsible {
  sector: string;
  channels: Channel[];
}

export interface FaqItem {
  question: string;
  answer: string;
  source?: string;
}

export interface Source {
  label: string;
  url: string;
  checkedAt: string;
}

export interface Service {
  slug: string;
  title: string;
  category: CategoryId;
  summary: string;
  purpose: string;
  whenToUse: string[];
  requirements: string[];
  documents: string[];
  steps: string[];
  links: OfficialLink[];
  responsible: Responsible;
  faq: FaqItem[];
  notes?: string[];
  keywords: string[];
  intents: string[];
  audience: Audience[];
  status: ValidationStatus;
  pendingNotes?: string[];
  sources: Source[];
  popular?: boolean;
  related?: string[];
}

export type Audience =
  | "graduacao-presencial"
  | "graduacao-ead"
  | "pos-graduacao"
  | "contratante"
  | "egresso"
  | "visitante"
  | "todos";

export interface OfficialSystem {
  id: string;
  name: string;
  description: string;
  url: string;
  icon: IconName;
  origin: string;
  loginHint?: string;
}

export interface InventoryItem {
  name: string;
  category: string;
  description: string;
  url: string;
  audience: string;
  linkStatus: "ok" | "erro-404" | "bloqueado-403" | "timeout" | "nao-verificado" | "conteudo-vazio";
  newLocation: string;
  foundAt: string;
  kind: "pagina" | "sistema" | "pdf" | "documento" | "formulario" | "externo" | "contato" | "rede-social";
}

export interface Problem {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  causes: string[];
  guidance: string[];
  serviceSlugs: string[];
  responsible: Responsible;
}

export interface Opportunity {
  id: string;
  title: string;
  kind: "estagio" | "emprego" | "curso" | "evento" | "extensao" | "pesquisa" | "intercambio" | "programa" | "extracurricular";
  description: string;
  url: string;
  source: string;
  date?: string;
  status: ValidationStatus;
}

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  url: string;
  category: NewsCategory;
  image?: string;
}

export type NewsCategory = "institucional" | "academico" | "financeiro" | "aviso" | "eventos" | "prazos" | "pos-graduacao";

export interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end?: string;
  kind: "prazo" | "aulas" | "evento" | "financeiro";
  description?: string;
  source: Source;
}

export type IconName =
  | "graduation-cap"
  | "wallet"
  | "file-text"
  | "clipboard-list"
  | "pencil-line"
  | "users"
  | "library"
  | "monitor-smartphone"
  | "headset"
  | "briefcase"
  | "book-open"
  | "calendar"
  | "laptop"
  | "smartphone"
  | "message-circle"
  | "calendar-check"
  | "building"
  | "shield-check"
  | "search"
  | "receipt"
  | "file-check"
  | "landmark"
  | "alert-circle"
  | "lock"
  | "globe"
  | "megaphone";
