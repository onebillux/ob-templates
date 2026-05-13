/**
 * Fake in-memory data for the sample pages.
 *
 * This is what a real "service hook" would return after hitting a backend.
 * See `component-docs/patterns/service-hook.md` for the canonical pattern once
 * you replace these arrays with real `useService` calls.
 */
export const sampleUsers = [
  {
    id: 'U-1001',
    name: 'Alice Johnson',
    email: 'alice.j@acme.co',
    role: 'Administrator',
    status: 'Active',
    lastLogin: '2026-05-07T14:22:00Z',
  },
  {
    id: 'U-1002',
    name: 'Ben Park',
    email: 'ben.park@acme.co',
    role: 'Editor',
    status: 'Active',
    lastLogin: '2026-05-06T08:11:00Z',
  },
  {
    id: 'U-1003',
    name: 'Cara Mendes',
    email: 'cara.m@acme.co',
    role: 'Viewer',
    status: 'Inactive',
    lastLogin: '2026-04-28T19:04:00Z',
  },
  {
    id: 'U-1004',
    name: 'Derek Liu',
    email: 'derek.liu@acme.co',
    role: 'Editor',
    status: 'YetToStart',
    lastLogin: null,
  },
  {
    id: 'U-1005',
    name: 'Evelyn Ortiz',
    email: 'eva.ortiz@acme.co',
    role: 'Administrator',
    status: 'Active',
    lastLogin: '2026-05-08T09:00:00Z',
  },
  {
    id: 'U-1006',
    name: 'Finn Walsh',
    email: 'finn@acme.co',
    role: 'Viewer',
    status: 'Expired',
    lastLogin: '2026-03-12T10:44:00Z',
  },
  {
    id: 'U-1007',
    name: 'Gina Patel',
    email: 'gina.p@acme.co',
    role: 'Editor',
    status: 'Active',
    lastLogin: '2026-05-08T07:12:00Z',
  },
  {
    id: 'U-1008',
    name: 'Hector Nguyen',
    email: 'hector.n@acme.co',
    role: 'Administrator',
    status: 'Active',
    lastLogin: '2026-05-07T22:33:00Z',
  },
];

export const sampleProducts = [
  {
    code: 'PR-BASE-01',
    name: 'Starter Plan',
    type: 'Base',
    price: 19.0,
    status: 'Active',
  },
  {
    code: 'PR-BASE-02',
    name: 'Growth Plan',
    type: 'Base',
    price: 49.0,
    status: 'Active',
  },
  {
    code: 'PR-BASE-03',
    name: 'Scale Plan',
    type: 'Base',
    price: 149.0,
    status: 'Active',
  },
  {
    code: 'PR-ADD-01',
    name: 'Extra 10 Seats',
    type: 'AddOn',
    price: 29.0,
    status: 'Active',
  },
  {
    code: 'PR-ADD-02',
    name: 'Priority Support',
    type: 'AddOn',
    price: 99.0,
    status: 'Inactive',
  },
];

export const roleOptions = [
  { label: 'Administrator', value: 'Administrator' },
  { label: 'Editor', value: 'Editor' },
  { label: 'Viewer', value: 'Viewer' },
];

export const statusOptions = [
  { label: 'Active', value: 'Active' },
  { label: 'Inactive', value: 'Inactive' },
  { label: 'Yet To Start', value: 'YetToStart' },
  { label: 'Expired', value: 'Expired' },
];

export const regionOptions = [
  { label: 'North America', value: 'NA' },
  { label: 'EMEA', value: 'EMEA' },
  { label: 'APAC', value: 'APAC' },
  { label: 'LATAM', value: 'LATAM' },
];
