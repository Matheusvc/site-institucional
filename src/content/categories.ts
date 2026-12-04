import type { Category, CategoryId } from "@/lib/domain/types";

export const CATEGORIES: Category[] = [
  {
    id: "matricula",
    title: "Matrícula e rematrícula",
    tagline: "Quero continuar, pausar ou mudar meu curso",
    description: "Rematrícula, trancamento, desistência, transferência, dependências e disciplinas de férias.",
    icon: "graduation-cap",
  },
  {
    id: "financeiro",
    title: "Financeiro",
    tagline: "Quero pagar, negociar ou entender um valor",
    description: "Boletos, segunda via, ressarcimentos, contratante, FIES, PROUNI e bolsas.",
    icon: "wallet",
  },
  {
    id: "documentacao",
    title: "Documentação",
    tagline: "Preciso de um documento oficial",
    description: "Histórico, declarações, diploma digital, programa de disciplinas e validação de documentos.",
    icon: "file-text",
  },
  {
    id: "requerimentos",
    title: "Requerimentos",
    tagline: "Quero pedir algo à universidade",
    description: "Aproveitamento de estudos, atividades complementares e outros pedidos pelo Portal do Aluno.",
    icon: "clipboard-list",
  },
  {
    id: "provas",
    title: "Provas e avaliações",
    tagline: "Tenho uma dúvida sobre nota, falta ou prova",
    description: "Revisão de prova, retificação e registro de nota, faltas, segunda chamada e exercícios domiciliares.",
    icon: "pencil-line",
  },
  {
    id: "coordenacao",
    title: "Coordenação",
    tagline: "Preciso falar com meu curso",
    description: "Contato com a coordenação, colegiado de curso, recurso ao CEPE e regime especial.",
    icon: "users",
  },
  {
    id: "biblioteca",
    title: "Biblioteca",
    tagline: "Quero livros, artigos ou ajuda com meu TCC",
    description: "Acervo, empréstimos, renovações, ficha catalográfica, nada consta e repositório.",
    icon: "library",
  },
  {
    id: "tecnologia",
    title: "Tecnologia",
    tagline: "Preciso acessar um sistema",
    description: "Portal do Aluno, ambientes AVA, App Ceuma e acesso às plataformas digitais.",
    icon: "monitor-smartphone",
  },
  {
    id: "atendimento",
    title: "Atendimento",
    tagline: "Quero falar com alguém",
    description: "Central de Atendimento, agendamento, WhatsApp, call center e Ouvidoria.",
    icon: "headset",
  },
  {
    id: "carreira",
    title: "Estágio e carreira",
    tagline: "Quero me desenvolver além da sala de aula",
    description: "Estágio, egressos, extensão, pesquisa, intercâmbio e vagas.",
    icon: "briefcase",
  },
];

export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c])) as Record<CategoryId, Category>;
