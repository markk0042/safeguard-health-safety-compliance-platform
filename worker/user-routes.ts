import { Hono } from "hono";
import type { Env } from './core-utils';
import { DocumentEntity, IncidentEntity, VisitorRequestEntity } from "./entities";
import { ok, bad, notFound, isStr } from './core-utils';
import type { SafetyDocument, Incident, Signature, VisitorRequest } from "@shared/types";
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // --- STATS (Dashboard) ---
  app.get('/api/stats', async (c) => {
    // Ensure seeds exist
    await DocumentEntity.ensureSeed(c.env);
    await IncidentEntity.ensureSeed(c.env);
    // Fetch all data (limit 1000 for demo purposes)
    const { items: docs } = await DocumentEntity.list(c.env, null, 1000);
    const { items: incidents } = await IncidentEntity.list(c.env, null, 1000);
    const totalDocs = docs.length;
    const signedDocs = docs.filter(d => d.status === 'Signed').length;
    const pendingDocs = docs.filter(d => d.status === 'Pending' || d.status === 'Overdue');
    const complianceScore = totalDocs > 0 ? Math.round((signedDocs / totalDocs) * 100) : 100;
    const openIncidents = incidents.filter(i => i.status === 'Open').length;
    // Sort incidents by date desc
    const recentIncidents = incidents
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);
    // Sort pending docs by date added desc
    const recentPendingDocs = pendingDocs
      .sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime())
      .slice(0, 5);
    return ok(c, {
      complianceScore,
      pendingActions: pendingDocs.length,
      openIncidents,
      totalDocuments: totalDocs,
      recentDocs: recentPendingDocs,
      recentIncidents
    });
  });
  // --- DOCUMENTS ---
  // List all documents
  app.get('/api/documents', async (c) => {
    await DocumentEntity.ensureSeed(c.env);
    const cq = c.req.query('cursor');
    const lq = c.req.query('limit');
    const page = await DocumentEntity.list(c.env, cq ?? null, lq ? Math.max(1, (Number(lq) | 0)) : undefined);
    return ok(c, page);
  });
  // Create a new document
  app.post('/api/documents', async (c) => {
    const body = (await c.req.json()) as Partial<SafetyDocument>;
    if (!body.title?.trim()) return bad(c, 'title required');
    const newDoc: SafetyDocument = {
      id: crypto.randomUUID(),
      title: body.title.trim(),
      type: body.type || "Policy",
      status: "Pending",
      dateAdded: new Date().toISOString().split('T')[0],
      dueDate: body.dueDate,
      description: body.description || "",
      content: body.content || "",
      signatures: []
    };
    return ok(c, await DocumentEntity.create(c.env, newDoc));
  });
  // Get specific document
  app.get('/api/documents/:id', async (c) => {
    const doc = new DocumentEntity(c.env, c.req.param('id'));
    if (!await doc.exists()) return notFound(c, 'document not found');
    return ok(c, await doc.getState());
  });
  // Sign a document
  app.post('/api/documents/:id/sign', async (c) => {
    const id = c.req.param('id');
    const { userId, userName, signatureData } = (await c.req.json()) as { userId?: string; userName?: string; signatureData?: string };
    if (!isStr(userId) || !isStr(signatureData)) return bad(c, 'userId and signatureData required');
    const doc = new DocumentEntity(c.env, id);
    if (!await doc.exists()) return notFound(c, 'document not found');
    const signature: Signature = {
      userId,
      userName: userName || "Unknown",
      signedAt: new Date().toISOString(),
      signatureData
    };
    const updated = await doc.addSignature(signature);
    return ok(c, updated);
  });
  // --- INCIDENTS ---
  // List incidents
  app.get('/api/incidents', async (c) => {
    await IncidentEntity.ensureSeed(c.env);
    const cq = c.req.query('cursor');
    const lq = c.req.query('limit');
    const page = await IncidentEntity.list(c.env, cq ?? null, lq ? Math.max(1, (Number(lq) | 0)) : undefined);
    return ok(c, page);
  });
  // Report an incident
  app.post('/api/incidents', async (c) => {
    const body = (await c.req.json()) as Partial<Incident>;
    if (!body.description?.trim()) return bad(c, 'description required');
    const newIncident: Incident = {
      id: crypto.randomUUID(),
      type: body.type || "Near Miss",
      location: body.location || "Unknown",
      date: body.date || new Date().toISOString(),
      status: "Open",
      reportedBy: body.reportedBy || "Anonymous",
      description: body.description.trim(),
      createdAt: Date.now(),
      images: body.images || []
    };
    return ok(c, await IncidentEntity.create(c.env, newIncident));
  });
  // --- COMPLIANCE / AUDIT ---
  // Get compliance logs (derived from documents for now)
  app.get('/api/compliance', async (c) => {
    // In a real app, we might query a dedicated AuditLog entity or index.
    // Here we'll just fetch all documents and extract signatures to form an audit log.
    const { items: docs } = await DocumentEntity.list(c.env, null, 100);
    const logs = docs.flatMap(d => (d.signatures || []).map(s => ({
      id: `audit-${d.id}-${s.userId}`,
      user: s.userName,
      action: "Signed Document",
      document: d.title,
      timestamp: s.signedAt,
      status: "Completed"
    })));
    // Sort by timestamp desc
    logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    return ok(c, { items: logs });
  });
  // --- VISITOR REQUESTS ---
  app.post('/api/visitors-request', async (c) => {
    const body = (await c.req.json()) as Partial<VisitorRequest>;
    // Basic validation
    if (!body.visitorName?.trim() || !body.visitorCompany?.trim() || !body.hostPerson?.trim()) {
      return bad(c, 'Missing required fields: visitorName, visitorCompany, hostPerson');
    }
    const newRequest: VisitorRequest = {
      id: crypto.randomUUID(),
      visitorName: body.visitorName.trim(),
      visitorCompany: body.visitorCompany.trim(),
      purpose: body.purpose?.trim() || "Visit",
      visitDate: body.visitDate || new Date().toISOString(),
      hostPerson: body.hostPerson.trim(),
      status: "Pending",
      createdAt: Date.now()
    };
    // Persist request
    const created = await VisitorRequestEntity.create(c.env, newRequest);
    // SIMULATION: Send email notification
    console.log(`[SIMULATION] Email sent to safety@safeguard.com for visitor: ${newRequest.visitorName}`);
    return ok(c, created);
  });
}