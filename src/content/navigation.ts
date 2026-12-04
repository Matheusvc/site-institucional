import type { IconName } from "@/lib/domain/types";

interface NavItem {
  href: string;
  label: string;
  icon: IconName;
  description: string;
  keywords: string[];
}

export const MAIN_NAV: NavItem[] = [
  { href: "/", label: "Início", icon: "building", description: "Página inicial", keywords: ["inicio", "home"] },
  {
    href: "/vida-academica",
    label: "Minha Vida Acadêmica",
    icon: "graduation-cap",
    description: "Curso, disciplinas, notas, frequência e pendências.",
    keywords: ["minhas notas", "frequencia", "disciplinas", "meu curso", "periodo", "pendencias", "situacao", "conclusao"],
  },
  {
    href: "/servicos",
    label: "Serviços Acadêmicos",
    icon: "clipboard-list",
    description: "Central com todos os serviços, organizados por necessidade.",
    keywords: ["servicos", "central de servicos", "requerimentos"],
  },
  {
    href: "/financeiro",
    label: "Financeiro",
    icon: "wallet",
    description: "Boletos, negociação, bolsas, FIES e PROUNI.",
    keywords: ["financeiro", "boleto", "mensalidade", "bolsa", "fies", "prouni"],
  },
  {
    href: "/documentos",
    label: "Documentos e Requerimentos",
    icon: "file-text",
    description: "Declarações, histórico, diploma e acompanhamento de solicitações.",
    keywords: ["documentos", "declaracao", "historico", "requerimento", "protocolo", "minhas solicitacoes"],
  },
  {
    href: "/biblioteca",
    label: "Biblioteca",
    icon: "library",
    description: "Acervo, Pergamum, biblioteca virtual e ficha catalográfica.",
    keywords: ["biblioteca", "livros", "pergamum", "acervo"],
  },
  {
    href: "/calendario",
    label: "Calendário Acadêmico",
    icon: "calendar",
    description: "Prazos, datas e calendários oficiais.",
    keywords: ["calendario", "prazos", "datas", "feriados", "inicio das aulas"],
  },
  {
    href: "/atendimento",
    label: "Atendimento",
    icon: "headset",
    description: "Descubra onde resolver seu problema e consulte o FAQ.",
    keywords: ["atendimento", "ajuda", "faq", "duvidas", "contato", "telefone", "whatsapp"],
  },
  {
    href: "/oportunidades",
    label: "Oportunidades",
    icon: "briefcase",
    description: "Estágios, vagas, extensão, pesquisa e intercâmbio.",
    keywords: ["oportunidades", "estagio", "vagas", "emprego", "intercambio", "extensao", "pesquisa", "iniciacao cientifica"],
  },
  {
    href: "/noticias",
    label: "Notícias e Comunicados",
    icon: "megaphone",
    description: "Notícias institucionais, comunicados e avisos.",
    keywords: ["noticias", "comunicados", "avisos", "novidades"],
  },
  {
    href: "/institucional",
    label: "Institucional",
    icon: "landmark",
    description: "Sobre a Ceuma, políticas, CPA, ENADE e mapa do site.",
    keywords: ["institucional", "sobre", "cpa", "enade", "reitoria", "privacidade", "mapa do site"],
  },
];
