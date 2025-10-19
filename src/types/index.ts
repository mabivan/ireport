export interface User {
  id: number;
  // Friendly display name used across the UI
  name: string;
  email: string;
  // active flag for admin management UI
  active: boolean;
  // legacy/optional fields kept for compatibility
  firstname?: string;
  lastname?: string;
  username?: string;
  isAdmin?: boolean;
  registered?: Date;
}

export interface Incident {
  id: number;
  createdOn: Date;
  createdBy: number;
  type: 'red-flag' | 'intervention';
  title: string;
  location: string;
  status: 'draft' | 'under investigation' | 'resolved' | 'rejected';
  images: string[];
  videos: string[];
  comment: string;
  // optional fields used by the dashboard UI
  category?: string;
  // string date for table display (ISO) when createdOn is not used
  date?: string;
}

export interface DashboardStats {
  totalReports: number;
  redFlags: number;
  interventions: number;
  resolved: number;
  pending: number;
  rejected: number;
}