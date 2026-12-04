import type { Service } from "@/lib/domain/types";
import { academicServices } from "./academico";
import { financialServices } from "./financeiro";
import { supportServices } from "./apoio";

export const SERVICES: Service[] = [...academicServices, ...financialServices, ...supportServices];
