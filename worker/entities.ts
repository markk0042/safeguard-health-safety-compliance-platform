import { IndexedEntity } from "./core-utils";
import type { SafetyDocument, Incident, Signature, VisitorRequest } from "@shared/types";
// Seed data for Documents
const SEED_DOCUMENTS: SafetyDocument[] = [
  {
    id: "doc-001",
    title: "Health & Safety Policy 2025",
    type: "Policy",
    status: "Pending",
    dateAdded: "2025-04-01",
    dueDate: "2025-04-15",
    description: "Annual update to the general health and safety policy for all employees.",
    content: "<h2>1. General Policy Statement</h2><p>It is the policy of SafeGuard Industries to ensure, so far as is reasonably practicable, the health, safety and welfare of all employees.</p>",
    signatures: []
  },
  {
    id: "doc-002",
    title: "Fire Safety Risk Assessment",
    type: "Risk Assessment",
    status: "Signed",
    dateAdded: "2025-03-15",
    description: "Assessment of fire hazards in the main warehouse.",
    signatures: []
  },
  {
    id: "doc-003",
    title: "Working at Height Procedure",
    type: "Procedure",
    status: "Pending",
    dateAdded: "2025-04-10",
    dueDate: "2025-04-20",
    description: "Standard operating procedure for using ladders and scaffolding.",
    signatures: []
  }
];
// DOCUMENT ENTITY
export class DocumentEntity extends IndexedEntity<SafetyDocument> {
  static readonly entityName = "document";
  static readonly indexName = "documents";
  static readonly initialState: SafetyDocument = {
    id: "",
    title: "",
    type: "Policy",
    status: "Pending",
    dateAdded: "",
    description: ""
  };
  static seedData = SEED_DOCUMENTS;
  async addSignature(signature: Signature): Promise<SafetyDocument> {
    return this.mutate(state => ({
      ...state,
      status: "Signed", // Simple logic: if signed by anyone, mark as signed for this demo context
      signatures: [...(state.signatures || []), signature]
    }));
  }
}
// INCIDENT ENTITY
export class IncidentEntity extends IndexedEntity<Incident> {
  static readonly entityName = "incident";
  static readonly indexName = "incidents";
  static readonly initialState: Incident = {
    id: "",
    type: "Near Miss",
    location: "",
    date: "",
    status: "Open",
    reportedBy: "",
    description: "",
    createdAt: 0,
    images: []
  };
  // No seed data for incidents initially, or we could add some
  static seedData: Incident[] = [
    {
      id: "inc-101",
      type: "Near Miss",
      location: "Warehouse Zone B",
      date: "2025-04-12T10:00",
      status: "Open",
      reportedBy: "John Doe",
      description: "Pallet stacked too high, nearly tipped over.",
      createdAt: Date.now(),
      images: []
    }
  ];
}
// VISITOR REQUEST ENTITY
export class VisitorRequestEntity extends IndexedEntity<VisitorRequest> {
  static readonly entityName = "visitor-request";
  static readonly indexName = "visitor-requests";
  static readonly initialState: VisitorRequest = {
    id: "",
    visitorName: "",
    visitorCompany: "",
    purpose: "",
    visitDate: "",
    hostPerson: "",
    status: "Pending",
    createdAt: 0
  };
}