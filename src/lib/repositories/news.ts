import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { classify, fetchWordpressNews } from "@/lib/integrations/wordpress";
import type { NewsItem } from "@/lib/domain/types";

const WP = "https://www.extranet.ceuma.br/ceuma-wordpress";

const SNAPSHOT: Omit<NewsItem, "category">[] = [
  { id: "s1", date: "2026-12-02T16:13:39", title: "Pioneira no Maranhão, Ceuma Expande Uso de Fresh Frozen na Formação em Saúde", excerpt: "A técnica, adotada inicialmente em Medicina, foi ampliada para outras áreas da formação em saúde.", url: `${WP}/pioneira-no-maranhao-ceuma-expande-uso-de-fresh-frozen-na-formacao-em-saude/` },
  { id: "s2", date: "2026-11-30T10:39:17", title: "PS / Pós-Graduação em Docência Criativa e Inovação Pedagógica (EAD)", excerpt: "Edital 068/2026 de pós-graduação lato sensu a distância.", url: `${WP}/ps-pos-graduacao-em-docencia-criativa-e-inovacao-pedagogica-ead/` },
  { id: "s3", date: "2026-11-25T15:08:27", title: "Disciplinas de Férias Janeiro/2027 – Confira a lista", excerpt: "Solicitação até 02/01/2027 pelo Portal do Aluno; aulas de 04 a 30/01/2027.", url: `${WP}/disciplinas-de-ferias-janeiro2027-confira-a-lista/` },
  { id: "s4", date: "2026-11-25T12:18:34", title: "Resultado Final Programa de Pós-Graduação em Odontologia Mestrado/Doutorado", excerpt: "Resultado final dos processos seletivos do programa de Odontologia.", url: `${WP}/resultado-final-programa-de-pos-graduacao-em-odontologia-mestradodoutorado/` },
  { id: "s5", date: "2026-11-24T12:06:13", title: "Programa Santander Médico do Futuro – 2ª edição", excerpt: "Vagas gratuitas para estudantes de Medicina no internato e médicos formados.", url: `${WP}/programa-santander-medico-do-futuro-2a-edicao/` },
  { id: "s6", date: "2026-11-24T10:07:11", title: "Edital de Aditamento / PS Mestrado Acadêmico em Biociências Aplicadas à Saúde", excerpt: "Aditamento ao processo seletivo do mestrado acadêmico.", url: `${WP}/edital-de-aditamento-ps-mestrado-academico-em-biociencias-aplicadas-a-saude/` },
  { id: "s7", date: "2026-11-18T10:42:41", title: "Receita Federal Acompanha Atividades Desenvolvidas pelo Núcleo de Apoio Contábil e Fiscal da Universidade Ceuma", excerpt: "Visita de delegados da Receita Federal ao NAF da Universidade Ceuma.", url: `${WP}/receita-federal-acompanha-atividades-desenvolvidas-pelo-nucleo-de-apoio-contabil-e-fiscal-da-universidade-ceuma/` },
  { id: "s8", date: "2026-11-11T16:02:40", title: "Edital de Bolsas de Estudo em New York e Itália – Turmas de 2027 e 2028", excerpt: "Bolsas cobrem 70% do valor de programas de três semanas ministrados em inglês.", url: `${WP}/edital-de-bolsas-de-estudos-em-new-york-e-italia-para-alunos-uniceuma-turmas-de-2027-e-2028/` },
  { id: "s9", date: "2026-11-11T15:49:38", title: "Calendário Acadêmico 2027", excerpt: "A Universidade Ceuma torna público o Calendário Acadêmico 2027.", url: `${WP}/calendario-academico-2027/` },
];

interface NewsResult {
  items: NewsItem[];
  live: boolean;
}

export async function listNews(): Promise<NewsResult> {
  "use cache";
  cacheLife("hours");
  cacheTag("news");
  try {
    const items = await fetchWordpressNews(12);
    if (items.length) return { items, live: true };
  } catch {
  }
  return { items: SNAPSHOT.map((n) => ({ ...n, category: classify(n.title) })), live: false };
}
