// PHASE 2 mock data. Phases 5+ replace this with FastAPI calls inside the service files.
export const delay = (v, ms = 350) => new Promise((r) => setTimeout(() => r(v), ms));

// Sample coordinates (Bhopal area). Real values come from the stops table once the backend is on.
export const STOP_COORDS = { Habibganj: [23.2296, 77.4393], 'MP Nagar': [23.2332, 77.4344], 'Board Office': [23.23, 77.43], College: [23.2599, 77.4126], Kolar: [23.17, 77.42], 'New Market': [23.233, 77.399], Roshanpura: [23.238, 77.405], Bairagarh: [23.279, 77.338] };

export const ROUTES = [
  { id: 'R-101', name: 'Habibganj – College', stops: [['Habibganj', '07:15'], ['MP Nagar', '07:25'], ['Board Office', '07:35'], ['College', '07:50']] },
  { id: 'R-102', name: 'Kolar – College', stops: [['Kolar', '07:05'], ['New Market', '07:25'], ['Roshanpura', '07:38'], ['College', '07:55']] },
  { id: 'R-103', name: 'Bairagarh – College', stops: [['Bairagarh', '07:10'], ['Roshanpura', '07:30'], ['New Market', '07:42'], ['College', '08:00']] },
].map((r) => ({ ...r, stops: r.stops.map(([name, time]) => ({ name, time, lat: STOP_COORDS[name][0], lng: STOP_COORDS[name][1] })) }));

export const STOP_NAMES = [...new Set(ROUTES.flatMap((r) => r.stops.map((s) => s.name)))].sort();

// currentIdx = index of the last stop passed, ahead = minutes travelled since it, delay = minutes late
export const BUSES = [
  { id: 1, number: 'BUS-12', routeId: 'R-101', status: 'On Time', delay: 0, currentIdx: 0, ahead: 2 },
  { id: 2, number: 'BUS-07', routeId: 'R-102', status: 'Delayed', delay: 10, currentIdx: 0, ahead: 3 },
  { id: 3, number: 'BUS-21', routeId: 'R-103', status: 'On Time', delay: 0, currentIdx: 1, ahead: 4 },
  { id: 4, number: 'BUS-03', routeId: 'R-101', status: 'Offline', delay: 0, currentIdx: -1, ahead: 0 },
];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const SCHEDULES = BUSES.filter((b) => b.status !== 'Offline').flatMap((b) => {
  const r = ROUTES.find((x) => x.id === b.routeId);
  const first = r.stops[0], last = r.stops[r.stops.length - 1];
  const rows = [
    { dep: first.time, arr: last.time, days: DAYS, label: r.name },
    { dep: '16:30', arr: '17:15', days: DAYS.slice(0, 5), label: `College – ${first.name}` },
  ];
  if (b.number === 'BUS-21') rows.push({ dep: '13:30', arr: '14:15', days: DAYS.slice(0, 5), label: `College – ${first.name}` });
  return rows.map((x, i) => ({ id: `${b.id}-${i}`, bus: b.number, route: x.label, departure: x.dep, arrival: x.arr, days: x.days }));
});

export let NOTIFICATIONS = [
  { id: 1, type: 'delayed', title: 'BUS-07 delayed', message: 'BUS-07 is running 10 minutes late due to traffic near New Market.', minsAgo: 6, read: false },
  { id: 2, type: 'arriving', title: 'BUS-12 arriving soon', message: 'BUS-12 will reach MP Nagar in about 8 minutes.', minsAgo: 12, read: false },
  { id: 3, type: 'departed', title: 'BUS-21 departed', message: 'BUS-21 left Bairagarh at 7:10 AM.', minsAgo: 55, read: true },
  { id: 4, type: 'schedule', title: 'Schedule changed', message: 'Evening trips on Route 02 now start at 4:45 PM from College.', minsAgo: 1500, read: true },
  { id: 5, type: 'emergency', title: 'Emergency announcement', message: 'Road closure on Hoshangabad Road. Route 03 will use the bypass until 6 PM.', minsAgo: 3000, read: true },
];

export let COMPLAINTS = [
  { id: 'C-1048', type: 'Bus Overcrowding', bus: 'BUS-12', route: 'R-101', stop: 'MP Nagar', description: 'The 7:25 bus is packed; some students cannot board.', status: 'Pending', date: '2026-10-02', student: 'Riya Verma', priority: 'High', own: false },
  { id: 'C-1047', type: 'Bus Delay', bus: 'BUS-07', route: 'R-102', stop: 'Kolar', description: 'Bus arrived 15 minutes late on Monday and Wednesday.', status: 'Pending', date: '2026-10-01', student: 'Karan Singh', priority: 'Medium', own: false },
  { id: 'C-1042', type: 'Bus Delay', bus: 'BUS-07', route: 'R-102', stop: 'New Market', description: 'Bus arrived 20 minutes late twice this week.', status: 'Investigating', date: '2026-09-28', student: 'Aarav Sharma', priority: 'Medium', own: true },
  { id: 'C-1031', type: 'Stop Problem', bus: '', route: 'R-101', stop: 'Board Office', description: 'Shelter roof is broken.', status: 'Resolved', date: '2026-09-20', student: 'Aarav Sharma', priority: 'Low', own: true },
];
export const addComplaint = (c) => { COMPLAINTS = [c, ...COMPLAINTS]; };
export const setNotifications = (n) => { NOTIFICATIONS = n; };
export const patchComplaint = (id, patch) => { COMPLAINTS = COMPLAINTS.map((c) => (c.id === id ? { ...c, ...patch } : c)); };

export let STUDENTS = [
  { id: 1, studentId: 'CS2021045', name: 'Aarav Sharma', department: 'Computer Science', email: 'student@college.edu', defaultStop: 'MP Nagar', status: 'Active' },
  { id: 2, studentId: 'CS2021051', name: 'Riya Verma', department: 'Computer Science', email: 'riya@college.edu', defaultStop: 'Habibganj', status: 'Active' },
  { id: 3, studentId: 'ME2022012', name: 'Karan Singh', department: 'Mechanical', email: 'karan@college.edu', defaultStop: 'Kolar', status: 'Active' },
  { id: 4, studentId: 'EC2021033', name: 'Neha Patel', department: 'Electronics', email: 'neha@college.edu', defaultStop: 'Bairagarh', status: 'Active' },
  { id: 5, studentId: 'CE2022008', name: 'Imran Khan', department: 'Civil', email: 'imran@college.edu', defaultStop: 'New Market', status: 'Inactive' },
];
export const patchStudent = (id, patch) => { STUDENTS = STUDENTS.map((x) => (x.id === id ? { ...x, ...patch } : x)); };
