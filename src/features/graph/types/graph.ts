import { EntityType } from "@/features/entities/types/entity";

export interface GraphNodeDto {
  id: string;
  type: EntityType;
  label: string;
}

export interface GraphEdgeDto {
  source: string;
  target: string;
  relationType:
    | "caused_by"
    | "led_to"
    | "participated_in"
    | "influenced"
    | "occurred_in"
    | "ruled_by"
    | string;
}

export interface GraphResponse {
  nodes: GraphNodeDto[];
  edges: GraphEdgeDto[];
}

export type GraphFilterState = Record<EntityType, boolean>;
