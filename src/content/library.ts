import type { LinkItem } from "@/lib/domain/types";
import { URLS } from "./official";

export const LOAN_RULES = [
  "Até 5 livros para levar para casa, por 10 dias",
  "Até 5 renovações on-line seguidas",
  "Até 5 livros para ler na biblioteca (devolução até 21h30)",
  "Atraso gera multa",
];

export const LIBRARY_TUTORIALS: LinkItem[] = [
  { label: "Pesquisar no acervo", url: URLS.tutorialPesquisaAcervo },
  { label: "Acessar o acervo virtual", url: URLS.tutorialAcervoVirtual },
  { label: "Reservar um livro", url: URLS.tutorialReserva },
  { label: "Trocar a senha da biblioteca", url: URLS.tutorialSenhaBiblioteca },
  { label: "Pedir o Nada Consta", url: URLS.tutorialNadaConsta },
];

export const LIBRARY_LINKS: LinkItem[] = [
  { label: "Avisos da biblioteca", url: URLS.bibliotecaAvisos },
  { label: "Treinamentos", url: URLS.bibliotecaTreinamentos },
  { label: "Vídeos e tutoriais", url: URLS.bibliotecaTutoriais },
  { label: "Site completo da biblioteca", url: URLS.bibliotecaSobre },
];

export const LIBRARY_MANUALS: LinkItem[] = [
  { label: "Horário de funcionamento", url: URLS.bibliotecaHorario },
  { label: "Manual do usuário", url: URLS.bibliotecaManualUsuario },
  { label: "Manual do visitante", url: URLS.bibliotecaManualVisitante },
  { label: "Política de conservação do acervo", url: URLS.bibliotecaPoliticaConservacao },
  { label: "Plano de contingência", url: URLS.bibliotecaContingencia },
  { label: "ISBN e ISSN", url: URLS.bibliotecaIsbn },
];
