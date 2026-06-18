export type EntityType = "event" | "person" | "place" | "state" | "concept";

export interface Entity {
  id: string;
  type: EntityType;
  name: string;
  description: string | null;
  dateStart: string | null;
  dateEnd: string | null;
  createdAt: string;
}

export interface PersistedRelation {
  id: string;
  fromEntityId: string;
  toEntityId: string;
  relationType: string;
  explanation: string | null;
  confidence: number | null;
  createdAt: string;
}

export interface EntityDetails {
  entity: Entity;
  incomingRelations: PersistedRelation[];
  outgoingRelations: PersistedRelation[];
  connectedEntities: Entity[];
}
