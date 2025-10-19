import { Incident, DashboardStats, User } from '../types';

export const mockIncidents: Incident[] = [
  {
    id: 1,
    createdOn: new Date('2024-01-15'),
    createdBy: 1,
    // optional fields used by dashboard
    date: new Date('2024-01-15').toISOString(),
    category: 'Corruption',
    type: 'red-flag',
    title: 'Bribery at City Hall',
    location: '6.5244, 3.3792',
    status: 'under investigation',
    images: [],
    videos: [],
    comment: 'Official demanding bribe for permit processing'
  },
  {
    id: 2,
    createdOn: new Date('2024-01-10'),
    createdBy: 1,
    date: new Date('2024-01-10').toISOString(),
    category: 'Infrastructure',
    type: 'intervention',
    title: 'Pothole on Main Road',
    location: '6.5244, 3.3792',
    status: 'draft',
    images: [],
    videos: [],
    comment: 'Large pothole causing traffic and accidents'
  },
  {
    id: 3,
    createdOn: new Date('2024-01-05'),
    createdBy: 1,
    date: new Date('2024-01-05').toISOString(),
    category: 'Finance',
    type: 'red-flag',
    title: 'Misuse of Public Funds',
    location: '6.5244, 3.3792',
    status: 'resolved',
    images: [],
    videos: [],
    comment: 'Evidence of fund diversion in local project'
  }
];

export const mockStats: DashboardStats = {
  totalReports: 12,
  redFlags: 8,
  interventions: 4,
  resolved: 6,
  pending: 4,
  rejected: 2
};

export const mockUsers: User[] = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', active: true },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', active: false },
  { id: 3, name: 'Carol Lee', email: 'carol@example.com', active: true },
  { id: 4, name: 'Dan Brown', email: 'dan@example.com', active: true },
  { id: 5, name: 'Eve Adams', email: 'eve@example.com', active: false },
  { id: 6, name: 'Frank White', email: 'frank@example.com', active: true }
];