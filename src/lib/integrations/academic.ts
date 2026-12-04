import "server-only";

export interface Enrollment {
  course: string;
  campus: string;
  modality: string;
  currentPeriod: number;
  totalPeriods: number;
  status: "matriculado" | "trancado" | "pendente";
  semester: string;
  completedHours: number;
  requiredHours: number;
  complementaryHours: { done: number; required: number };
}

export interface Subject {
  code: string;
  name: string;
  modality: "Presencial" | "Semipresencial" | "EaD";
  grades: { label: string; value: number | null }[];
  attendance: number;
  absences: number;
  maxAbsences: number;
  status: "cursando" | "aprovado" | "risco";
}

export interface Pending {
  id: string;
  title: string;
  description: string;
  serviceSlug: string;
  severity: "info" | "atencao" | "critico";
}

export interface RequestEvent {
  date: string;
  status: string;
  description: string;
  sector: string;
}

export type RequestStatus = "aberto" | "em-analise" | "pendente-aluno" | "deferido" | "indeferido";

export interface StudentRequest {
  protocol: string;
  title: string;
  serviceSlug: string;
  openedAt: string;
  sector: string;
  status: RequestStatus;
  updatedAt: string;
  history: RequestEvent[];
}

interface AcademicRecordsProvider {
  readonly kind: "demo" | "oficial";
  getEnrollment(studentId: string): Promise<Enrollment>;
  getSubjects(studentId: string): Promise<Subject[]>;
  getPendings(studentId: string): Promise<Pending[]>;
  getRequests(studentId: string): Promise<StudentRequest[]>;
}

const DEMO_SUBJECTS: Subject[] = [
  { code: "DEMO101", name: "Disciplina Demonstrativa A", modality: "Presencial", grades: [{ label: "AV1", value: 8.5 }, { label: "AV2", value: 7.0 }, { label: "AV3", value: null }], attendance: 94, absences: 4, maxAbsences: 18, status: "cursando" },
  { code: "DEMO102", name: "Disciplina Demonstrativa B", modality: "Semipresencial", grades: [{ label: "AV1", value: 6.0 }, { label: "AV2", value: 5.5 }, { label: "AV3", value: null }], attendance: 81, absences: 12, maxAbsences: 18, status: "risco" },
  { code: "DEMO103", name: "Disciplina Demonstrativa C", modality: "Presencial", grades: [{ label: "AV1", value: 9.0 }, { label: "AV2", value: 9.5 }, { label: "AV3", value: null }], attendance: 100, absences: 0, maxAbsences: 18, status: "cursando" },
  { code: "DEMO104", name: "Disciplina Demonstrativa D", modality: "EaD", grades: [{ label: "AV1", value: 7.5 }, { label: "AV2", value: null }, { label: "AV3", value: null }], attendance: 90, absences: 0, maxAbsences: 0, status: "cursando" },
];

const DEMO_REQUESTS: StudentRequest[] = [
  {
    protocol: "DEMO-2026-000123",
    title: "Declaração de situação acadêmica",
    serviceSlug: "declaracao-de-situacao-academica",
    openedAt: "2026-11-28",
    sector: "Central de Atendimento",
    status: "deferido",
    updatedAt: "2026-11-29",
    history: [
      { date: "2026-11-28", status: "Aberto", description: "Requerimento registrado pelo Portal do Aluno.", sector: "Portal do Aluno" },
      { date: "2026-11-28", status: "Em análise", description: "Encaminhado para emissão.", sector: "Central de Atendimento" },
      { date: "2026-11-29", status: "Deferido", description: "Documento disponível para download.", sector: "Central de Atendimento" },
    ],
  },
  {
    protocol: "DEMO-2026-000187",
    title: "Revisão de prova",
    serviceSlug: "revisao-de-prova",
    openedAt: "2026-11-25",
    sector: "Coordenação do curso",
    status: "em-analise",
    updatedAt: "2026-12-01",
    history: [
      { date: "2026-11-25", status: "Aberto", description: "Requerimento registrado com anexos digitais.", sector: "Portal do Aluno" },
      { date: "2026-11-27", status: "Documento recebido", description: "Prova original entregue na Central (prazo de 5 dias úteis).", sector: "Central de Atendimento" },
      { date: "2026-12-01", status: "Em análise", description: "Encaminhado ao professor da disciplina.", sector: "Coordenação do curso" },
    ],
  },
  {
    protocol: "DEMO-2026-000201",
    title: "Atividades complementares",
    serviceSlug: "atividades-complementares",
    openedAt: "2026-11-30",
    sector: "Coordenação do curso",
    status: "pendente-aluno",
    updatedAt: "2026-12-02",
    history: [
      { date: "2026-11-30", status: "Aberto", description: "Certificados anexados.", sector: "Portal do Aluno" },
      { date: "2026-12-02", status: "Pendente do aluno", description: "Um certificado está ilegível. Reenvie o arquivo.", sector: "Coordenação do curso" },
    ],
  },
];

const demoProvider: AcademicRecordsProvider = {
  kind: "demo",
  async getEnrollment() {
    return {
      course: "Curso de Demonstração (Bacharelado)",
      campus: "Campus de demonstração",
      modality: "Presencial",
      currentPeriod: 5,
      totalPeriods: 8,
      status: "matriculado",
      semester: "2026.2",
      completedHours: 1840,
      requiredHours: 3200,
      complementaryHours: { done: 120, required: 200 },
    };
  },
  async getSubjects() {
    return DEMO_SUBJECTS;
  },
  async getPendings() {
    return [
      { id: "p1", title: "Atividades complementares incompletas", description: "Faltam 80 h para integralizar (exemplo).", serviceSlug: "atividades-complementares", severity: "atencao" },
      { id: "p2", title: "Frequência perto do limite", description: "Disciplina Demonstrativa B com 12 de 18 faltas permitidas (exemplo).", serviceSlug: "retificacao-de-faltas", severity: "critico" },
      { id: "p3", title: "Requerimento aguardando você", description: "Reenvie o certificado ilegível (exemplo).", serviceSlug: "atividades-complementares", severity: "info" },
    ];
  },
  async getRequests() {
    return DEMO_REQUESTS;
  },
};

export function getAcademicProvider(): AcademicRecordsProvider {
  return demoProvider;
}
