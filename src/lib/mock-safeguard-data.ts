import { CheckCircle, Clock, AlertTriangle, FileText } from "lucide-react";
export interface Document {
  id: string;
  title: string;
  type: "Policy" | "Risk Assessment" | "Procedure" | "Training";
  status: "Pending" | "Signed" | "Overdue";
  dateAdded: string;
  dueDate?: string;
  description: string;
  content?: string; // HTML content for the viewer
}
export interface Incident {
  id: string;
  type: "Near Miss" | "Accident" | "Hazard";
  location: string;
  date: string;
  status: "Open" | "Investigating" | "Closed";
  reportedBy: string;
  description: string;
}
export interface Stat {
  label: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down" | "neutral";
  icon: any;
  color: string;
}
export const MOCK_STATS: Stat[] = [
  {
    label: "Compliance Score",
    value: "94%",
    change: "+2.5%",
    trend: "up",
    icon: CheckCircle,
    color: "text-emerald-600",
  },
  {
    label: "Pending Actions",
    value: 3,
    change: "Urgent",
    trend: "down",
    icon: Clock,
    color: "text-amber-600",
  },
  {
    label: "Open Incidents",
    value: 1,
    change: "Low Risk",
    trend: "neutral",
    icon: AlertTriangle,
    color: "text-blue-600",
  },
  {
    label: "Total Documents",
    value: 24,
    change: "All Active",
    trend: "up",
    icon: FileText,
    color: "text-slate-600",
  },
];
export const MOCK_DOCUMENTS: Document[] = [
  {
    id: "doc-001",
    title: "Health & Safety Policy 2025",
    type: "Policy",
    status: "Pending",
    dateAdded: "2025-04-01",
    dueDate: "2025-04-15",
    description: "Annual update to the general health and safety policy for all employees.",
    content: `
      <h2>1. General Policy Statement</h2>
      <p>It is the policy of SafeGuard Industries to ensure, so far as is reasonably practicable, the health, safety and welfare of all employees working for the company and other persons who may be affected by our undertakings.</p>
      <h2>2. Responsibilities</h2>
      <p>Management is responsible for providing and maintaining:</p>
      <ul>
        <li>Safe systems of work</li>
        <li>Safe plant and equipment</li>
        <li>Necessary information, instruction, training and supervision</li>
      </ul>
      <h2>3. Employee Duties</h2>
      <p>All employees have a duty to cooperate with supervisors and managers on health and safety matters, not to interfere with anything provided to safeguard their health and safety, and to take reasonable care of their own health and safety.</p>
      <h2>4. Emergency Procedures</h2>
      <p>In the event of a fire or other emergency, all staff must evacuate the building immediately via the nearest safe exit and assemble at the designated assembly point.</p>
    `
  },
  {
    id: "doc-002",
    title: "Fire Safety Risk Assessment",
    type: "Risk Assessment",
    status: "Signed",
    dateAdded: "2025-03-15",
    description: "Assessment of fire hazards in the main warehouse.",
  },
  {
    id: "doc-003",
    title: "Working at Height Procedure",
    type: "Procedure",
    status: "Pending",
    dateAdded: "2025-04-10",
    dueDate: "2025-04-20",
    description: "Standard operating procedure for using ladders and scaffolding.",
    content: `
      <h2>1. Scope</h2>
      <p>This procedure applies to all work activities where there is a risk of falling liable to cause personal injury.</p>
      <h2>2. Risk Assessment</h2>
      <p>Before any work at height is undertaken, a risk assessment must be carried out. The assessment should consider:</p>
      <ul>
        <li>Can the work be done from the ground?</li>
        <li>Is the equipment suitable?</li>
        <li>Are the people involved competent?</li>
      </ul>
    `
  },
  {
    id: "doc-004",
    title: "Manual Handling Training",
    type: "Training",
    status: "Overdue",
    dateAdded: "2025-03-01",
    dueDate: "2025-03-14",
    description: "Mandatory training for warehouse staff.",
  },
  {
    id: "doc-005",
    title: "COSHH Assessment - Cleaning Agents",
    type: "Risk Assessment",
    status: "Signed",
    dateAdded: "2025-02-20",
    description: "Control of Substances Hazardous to Health assessment for new cleaning supplies.",
  },
];
export const MOCK_INCIDENTS: Incident[] = [
  {
    id: "inc-101",
    type: "Near Miss",
    location: "Warehouse Zone B",
    date: "2025-04-12",
    status: "Open",
    reportedBy: "John Doe",
    description: "Pallet stacked too high, nearly tipped over when forklift passed.",
  },
  {
    id: "inc-102",
    type: "Hazard",
    location: "Kitchen Area",
    date: "2025-04-10",
    status: "Closed",
    reportedBy: "Jane Smith",
    description: "Spilled water on floor, no signage available. Area cleaned immediately.",
  },
  {
    id: "inc-103",
    type: "Accident",
    location: "Loading Bay",
    date: "2025-03-28",
    status: "Investigating",
    reportedBy: "Mike Johnson",
    description: "Employee slipped on oil patch, minor ankle sprain.",
  },
];