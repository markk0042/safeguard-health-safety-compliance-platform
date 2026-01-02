export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
export interface SafetyDocument {
  id: string;
  title: string;
  type: "Policy" | "Risk Assessment" | "Procedure" | "Training";
  status: "Pending" | "Signed" | "Overdue";
  dateAdded: string;
  dueDate?: string;
  description: string;
  content?: string;
  signatures?: Signature[];
}
export interface Signature {
  userId: string;
  userName: string;
  signedAt: string;
  signatureData: string; // Base64
}
export interface Incident {
  id: string;
  type: "Near Miss" | "Accident" | "Hazard";
  location: string;
  date: string;
  status: "Open" | "Investigating" | "Closed";
  reportedBy: string;
  description: string;
  createdAt: number;
  images?: string[]; // Base64 encoded images
}
export interface AuditLog {
  id: string;
  user: string;
  action: string;
  document: string;
  timestamp: string;
  status: string;
  ip?: string;
}
export interface VisitorRequest {
  id: string;
  visitorName: string;
  visitorCompany: string;
  purpose: string;
  visitDate: string;
  hostPerson: string;
  status: "Pending" | "Approved" | "Rejected";
  createdAt: number;
}
// Legacy types for compatibility if needed, though we are replacing usage
export interface User {
  id: string;
  name: string;
}
export interface Chat {
  id: string;
  title: string;
}
export interface ChatMessage {
  id: string;
  chatId: string;
  userId: string;
  text: string;
  ts: number;
}