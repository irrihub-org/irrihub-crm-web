import type { LeadSource, LifecycleStage, Paginated } from "./dashboard";

export interface PipelineParty {
  id: string;
  numeric_id: number;
  type: "farmer" | "agro_dealer" | "field_agent" | "service_provider";
  name: string;
  phone: string;
  email: string | null;
  county: string | null;
  stage: LifecycleStage | null;
  source: LeadSource;
  assignee: string | null;
  days_in_stage: number | null;
  created_at: string;
}

export type PipelinePage = Paginated<PipelineParty>;

export interface PipelineFacets {
  sources: Record<string, number>;
  stages: Record<string, number>;
  types: Record<string, number>;
  counties: Record<string, number>;
}

export interface PipelineFilters {
  search?: string;
  type?: string[];
  source?: string[];
  stage?: string[];
  county?: string;
  sort?: string;
}
