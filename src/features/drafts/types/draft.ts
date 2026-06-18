export type DraftStatus = "pending" | "approved" | "rejected";

export interface DraftEntity {
  type: "event" | "person" | "place" | "state" | "concept";
  name: string;
  description: string;
  dateStart?: string | null;
  dateEnd?: string | null;
}

export interface DraftRelation {
  from: string;
  to: string;
  relationType:
    | "caused_by"
    | "led_to"
    | "participated_in"
    | "influenced"
    | "occurred_in"
    | "ruled_by";
  explanation: string;
  confidence: number;
}

export interface DraftSource {
  title: string;
  url?: string | null;
  description: string;
}

export interface HistoricalDraftContent {
  summary: string;
  entities: DraftEntity[];
  relations: DraftRelation[];
  sources: DraftSource[];
}

export interface Draft {
  id: string;
  topic: string;
  rawResponse: HistoricalDraftContent;
  status: DraftStatus;
  createdAt: string;
}

export interface GeneratedDraftResponse extends HistoricalDraftContent {
  draftId: string;
  topic: string;
}
