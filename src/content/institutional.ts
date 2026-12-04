import type { LinkItem } from "@/lib/domain/types";
import { URLS } from "./official";

export const INSTITUTIONAL_GROUPS: { title: string; links: LinkItem[] }[] = [
  {
    title: "Sobre a Ceuma",
    links: [
      { label: "A Universidade", url: URLS.sobre },
      { label: "Corpo dirigente", url: URLS.corpoDirigente },
      { label: "CPA — avaliação institucional", url: URLS.cpa },
      { label: "Núcleos de apoio", url: URLS.nucleos },
      { label: "EaD na Ceuma", url: URLS.ead },
    ],
  },
  {
    title: "Seu curso",
    links: [
      { label: "Cursos de graduação", url: URLS.graduacao },
      { label: "ENADE", url: URLS.enade },
      { label: "Condições de oferta do curso", url: URLS.condicoesOferta },
      { label: "FIES e PROUNI", url: URLS.fiesProuni },
      { label: "Consulta de formados", url: URLS.consultaFormados },
    ],
  },
  {
    title: "Pós-graduação e pesquisa",
    links: [
      { label: "Especialização", url: URLS.especializacao },
      { label: "Mestrado", url: URLS.mestrado },
      { label: "Doutorado", url: URLS.doutorado },
      { label: "Revistas Ceuma", url: URLS.revistas },
    ],
  },
];

export const INSTITUTIONAL_MORE_LINKS: LinkItem[] = [
  { label: "Grupo Ceuma", url: URLS.grupoCeuma },
  { label: "Cadastro e-MEC", url: URLS.emec },
  { label: "Todas as pós-graduações", url: URLS.posGraduacao },
  { label: "Produções técnicas", url: URLS.producoesTecnicas },
  { label: "Revista RCCP (site antigo)", url: URLS.revistaRccp },
  { label: "Pesquisa e extensão (site antigo)", url: URLS.extensaoAntigo },
  { label: "NEAD — EaD (site antigo)", url: URLS.nead },
  { label: "Formas de ingresso", url: URLS.ingresso },
  { label: "Vestibular", url: URLS.vestibular },
  { label: "Editais e manuais", url: URLS.editais },
  { label: "Resultados", url: URLS.resultados },
  { label: "Acompanhamento do processo seletivo", url: URLS.acompanhamentoProcessoSeletivo },
  { label: "Política de privacidade", url: URLS.privacidade },
  { label: "Propriedade intelectual", url: URLS.propriedadeIntelectual },
  { label: "Acessibilidade", url: URLS.acessibilidade },
  { label: "Igualdade salarial — Renascença (PDF)", url: URLS.igualdadeSalarialRenascenca },
  { label: "Igualdade salarial — Imperatriz (PDF)", url: URLS.igualdadeSalarialImperatriz },
  { label: "Trabalhe conosco", url: URLS.trabalheConosco },
  { label: "Seleção de docentes", url: URLS.selecaoDocentes },
];

export const FOOTER_COLUMNS: { title: string; links: LinkItem[] }[] = [
  {
    title: "Ajuda",
    links: [
      { label: "Central de Atendimento", url: "/atendimento" },
      { label: "Perguntas frequentes", url: "/atendimento#faq" },
      { label: "Agendar atendimento", url: URLS.agendamento },
      { label: "Ouvidoria", url: "/servicos/ouvidoria" },
    ],
  },
  {
    title: "Universidade Ceuma",
    links: [
      { label: "Portal institucional", url: URLS.institucional },
      { label: "Política de privacidade", url: URLS.privacidade },
      { label: "Acessibilidade", url: URLS.acessibilidade },
      { label: "Mapa do site", url: "/institucional/mapa-do-site" },
    ],
  },
];

export const SOCIAL_LINKS: LinkItem[] = [
  { label: "Instagram", url: URLS.instagram },
  { label: "YouTube", url: URLS.youtube },
  { label: "Facebook", url: URLS.facebook },
  { label: "X", url: URLS.x },
];
