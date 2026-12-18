const daysAgo = (n) => {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString().split('T')[0]
}

const daysFromNow = (n) => {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return d.toISOString().split('T')[0]
}

export const LEAD_STAGES = [
  'New',
  'Contacted',
  'Qualified',
  'Interested',
  'Proposal Sent',
  'Negotiation',
  'Converted',
  'Lost',
]

export const LEAD_SOURCES = [
  'Website Form',
  'Google Ads',
  'LinkedIn',
  'Referral',
  'Cold Call',
  'Trade Expo',
  'WhatsApp',
]

export const LEAD_PRIORITIES = ['High', 'Medium', 'Low']

export const INITIAL_COMPANIES = [
  { id: 'cmp-1', name: 'Dilexora Enterprise Pvt Ltd', industry: 'B2B Technology & SaaS', currency: 'INR', plan: 'Enterprise', city: 'Bengaluru' },
  { id: 'cmp-2', name: 'Dilexora Digital Solutions', industry: 'Consulting & Managed Services', currency: 'INR', plan: 'Growth', city: 'Mumbai' },
]

export const INITIAL_BRANCHES = [
  { id: 'br-1', companyId: 'cmp-1', name: 'Bengaluru HQ', code: 'BLR-01', city: 'Bengaluru', state: 'Karnataka', manager: 'Ananya Nair', phone: '+91 80 4120 9900', headcount: 42 },
  { id: 'br-2', companyId: 'cmp-1', name: 'Mumbai West', code: 'MUM-02', city: 'Mumbai', state: 'Maharashtra', manager: 'Rohan Kulkarni', phone: '+91 22 6610 4410', headcount: 28 },
  { id: 'br-3', companyId: 'cmp-1', name: 'Delhi NCR', code: 'DEL-03', city: 'Gurugram', state: 'Haryana', manager: 'Kavita Mehta', phone: '+91 124 450 8820', headcount: 24 },
  { id: 'br-4', companyId: 'cmp-1', name: 'Hyderabad Hub', code: 'HYD-04', city: 'Hyderabad', state: 'Telangana', manager: 'Siddharth Rao', phone: '+91 40 2311 7740', headcount: 19 },
  { id: 'br-5', companyId: 'cmp-2', name: 'Mumbai Central', code: 'MUM-C1', city: 'Mumbai', state: 'Maharashtra', manager: 'Rohan Kulkarni', phone: '+91 22 6610 9912', headcount: 16 },
]

export const INITIAL_USERS = [
  { id: 'u-1', companyId: 'cmp-1', name: 'Dilip Kumar', role: 'Company Owner', designation: 'Managing Director', branch: 'Bengaluru HQ', email: 'dilip@dilexora.com', phone: '+91 98450 11220', status: 'Active' },
  { id: 'u-2', companyId: 'cmp-1', name: 'Ananya Nair', role: 'CRM Manager', designation: 'Regional Sales Head', branch: 'Bengaluru HQ', email: 'ananya@dilexora.com', phone: '+91 98450 22331', status: 'Active' },
  { id: 'u-3', companyId: 'cmp-1', name: 'Rohan Kulkarni', role: 'Branch Manager', designation: 'Branch Head', branch: 'Mumbai West', email: 'rohan@dilexora.com', phone: '+91 98200 44512', status: 'Active' },
  { id: 'u-4', companyId: 'cmp-1', name: 'Kavita Mehta', role: 'Sales Executive', designation: 'Senior Account Executive', branch: 'Delhi NCR', email: 'kavita@dilexora.com', phone: '+91 98110 77823', status: 'Active' },
  { id: 'u-5', companyId: 'cmp-1', name: 'Siddharth Rao', role: 'Sales Executive', designation: 'Account Executive', branch: 'Hyderabad Hub', email: 'siddharth@dilexora.com', phone: '+91 98490 55109', status: 'Active' },
  { id: 'u-6', companyId: 'cmp-1', name: 'Priya Menon', role: 'HR Manager', designation: 'Head of People', branch: 'Bengaluru HQ', email: 'priya@dilexora.com', phone: '+91 98450 99145', status: 'Active' },
  { id: 'u-7', companyId: 'cmp-1', name: 'Vikram Deshmukh', role: 'Finance Manager', designation: 'Financial Controller', branch: 'Mumbai West', email: 'vikram@dilexora.com', phone: '+91 98200 33198', status: 'Active' },
  { id: 'u-8', companyId: 'cmp-1', name: 'Neha Verma', role: 'Sales Executive', designation: 'Inside Sales Lead', branch: 'Bengaluru HQ', email: 'neha@dilexora.com', phone: '+91 98450 66210', status: 'Active' },
]

export const INITIAL_MASTERS = {
  sources: [
    { id: 'src-1', name: 'Website Form', code: 'WEB', status: 'Active' },
    { id: 'src-2', name: 'Google Ads', code: 'GADS', status: 'Active' },
    { id: 'src-3', name: 'LinkedIn', code: 'LNKD', status: 'Active' },
    { id: 'src-4', name: 'Referral', code: 'REF', status: 'Active' },
    { id: 'src-5', name: 'Cold Call', code: 'CALL', status: 'Active' },
    { id: 'src-6', name: 'Trade Expo', code: 'EXPO', status: 'Active' },
    { id: 'src-7', name: 'WhatsApp', code: 'WA', status: 'Active' },
  ],
  status: LEAD_STAGES.map((name, i) => ({ id: `st-${i + 1}`, name, code: name.slice(0, 3).toUpperCase(), status: 'Active' })),
  categories: [
    { id: 'cat-1', name: 'Enterprise SaaS', code: 'ENT', status: 'Active' },
    { id: 'cat-2', name: 'SMB Annual', code: 'SMB', status: 'Active' },
    { id: 'cat-3', name: 'Implementation Services', code: 'IMP', status: 'Active' },
    { id: 'cat-4', name: 'Hardware & IoT', code: 'HW', status: 'Active' },
  ],
  products: [
    { id: 'prd-1', name: 'Dilexora CRM Suite', sku: 'DX-CRM-01', price: 185000, tax: 18, category: 'Enterprise SaaS', status: 'Active' },
    { id: 'prd-2', name: 'Dilexora HRMS Core', sku: 'DX-HR-02', price: 140000, tax: 18, category: 'Enterprise SaaS', status: 'Active' },
    { id: 'prd-3', name: 'Payroll & Compliance Pack', sku: 'DX-PAY-03', price: 95000, tax: 18, category: 'Enterprise SaaS', status: 'Active' },
    { id: 'prd-4', name: 'Analytics BI Add-on', sku: 'DX-BI-04', price: 75000, tax: 18, category: 'Enterprise SaaS', status: 'Active' },
    { id: 'prd-5', name: 'Enterprise ERP Bundle', sku: 'DX-ERP-05', price: 420000, tax: 18, category: 'Enterprise SaaS', status: 'Active' },
    { id: 'prd-6', name: 'Field Sales Mobile App', sku: 'DX-MOB-06', price: 65000, tax: 18, category: 'SMB Annual', status: 'Active' },
  ],
  services: [
    { id: 'srv-1', name: 'Onboarding & Data Migration', code: 'SRV-ONB', price: 60000, status: 'Active' },
    { id: 'srv-2', name: 'Custom Workflow Integration', code: 'SRV-INT', price: 120000, status: 'Active' },
    { id: 'srv-3', name: 'Annual Priority Support', code: 'SRV-SUP', price: 45000, status: 'Active' },
    { id: 'srv-4', name: 'Executive Team Training', code: 'SRV-TRN', price: 35000, status: 'Active' },
  ],
  customerCategories: [
    { id: 'cc-1', name: 'Strategic Account', code: 'STR', status: 'Active' },
    { id: 'cc-2', name: 'Mid-Market', code: 'MID', status: 'Active' },
    { id: 'cc-3', name: 'Growth Startup', code: 'GRW', status: 'Active' },
    { id: 'cc-4', name: 'Channel Partner', code: 'PRT', status: 'Active' },
  ],
  departments: [
    { id: 'dept-1', name: 'Sales & Revenue', head: 'Ananya Nair', employees: 28, status: 'Active' },
    { id: 'dept-2', name: 'Engineering', head: 'Arjun Subramanian', employees: 34, status: 'Active' },
    { id: 'dept-3', name: 'Human Resources', head: 'Priya Menon', employees: 9, status: 'Active' },
    { id: 'dept-4', name: 'Finance & Legal', head: 'Vikram Deshmukh', employees: 11, status: 'Active' },
    { id: 'dept-5', name: 'Operations & CST', head: 'Rohan Kulkarni', employees: 18, status: 'Active' },
    { id: 'dept-6', name: 'Customer Success', head: 'Kavita Mehta', employees: 13, status: 'Active' },
  ],
  designations: [
    { id: 'des-1', name: 'Managing Director', level: 'L7', status: 'Active' },
    { id: 'des-2', name: 'Regional Sales Head', level: 'L6', status: 'Active' },
    { id: 'des-3', name: 'Senior Account Executive', level: 'L4', status: 'Active' },
    { id: 'des-4', name: 'Lead Software Engineer', level: 'L5', status: 'Active' },
    { id: 'des-5', name: 'HR Business Partner', level: 'L4', status: 'Active' },
    { id: 'des-6', name: 'Financial Analyst', level: 'L3', status: 'Active' },
  ],
  employmentTypes: [
    { id: 'et-1', name: 'Full-Time Permanent', code: 'FTP', status: 'Active' },
    { id: 'et-2', name: 'Contractual', code: 'CON', status: 'Active' },
    { id: 'et-3', name: 'Internship', code: 'INT', status: 'Active' },
    { id: 'et-4', name: 'Consultant', code: 'CSL', status: 'Active' },
  ],
}

export const INITIAL_LEADS = [
  {
    id: 'LD-1041',
    companyId: 'cmp-1',
    name: 'Rajesh Sharma',
    companyName: 'Apex Logistics India',
    mobile: '9820145632',
    altMobile: '9820145600',
    email: 'rajesh.sharma@apexlogistics.in',
    address: 'Plot 42, Andheri East',
    city: 'Mumbai',
    state: 'Maharashtra',
    source: 'Website Form',
    category: 'Enterprise SaaS',
    priority: 'High',
    stage: 'Converted',
    dealValue: 640000,
    collectedAmount: 640000,
    assignedTo: 'Rohan Kulkarni',
    branch: 'Mumbai West',
    createdDate: daysAgo(0),
    nextFollowUp: daysFromNow(3),
    notes: 'Multi-branch CRM + HRMS deployment signed for 120 seats.',
    products: [
      { id: 'lp-1', name: 'Enterprise ERP Bundle', qty: 1, price: 420000, discount: 0, tax: 18, status: 'Converted' },
      { id: 'lp-2', name: 'Onboarding & Data Migration', qty: 2, price: 110000, discount: 0, tax: 18, status: 'Converted' },
    ],
  },
  {
    id: 'LD-1042',
    companyId: 'cmp-1',
    name: 'Meera Krishnan',
    companyName: 'Kaveri Precision Tools',
    mobile: '9845123490',
    altMobile: '',
    email: 'meera@kaveritools.com',
    address: '18 Industrial Estate, Peenya',
    city: 'Bengaluru',
    state: 'Karnataka',
    source: 'Google Ads',
    category: 'Enterprise SaaS',
    priority: 'High',
    stage: 'Negotiation',
    dealValue: 485000,
    collectedAmount: 150000,
    assignedTo: 'Ananya Nair',
    branch: 'Bengaluru HQ',
    createdDate: daysAgo(0),
    nextFollowUp: daysFromNow(1),
    notes: 'Legal reviewing SLA addendum; expects PO by Friday.',
    products: [
      { id: 'lp-3', name: 'Dilexora CRM Suite', qty: 2, price: 185000, discount: 10000, tax: 18, status: 'Quoted' },
      { id: 'lp-4', name: 'Analytics BI Add-on', qty: 1, price: 75000, discount: 0, tax: 18, status: 'Interested' },
    ],
  },
  {
    id: 'LD-1043',
    companyId: 'cmp-1',
    name: 'Vikramaditya Singh',
    companyName: 'NorthStar MedTech',
    mobile: '9811245678',
    altMobile: '9811245679',
    email: 'vsingh@northstarmed.in',
    address: 'Cyber Hub Tower B',
    city: 'Gurugram',
    state: 'Haryana',
    source: 'LinkedIn',
    category: 'Enterprise SaaS',
    priority: 'Medium',
    stage: 'Proposal Sent',
    dealValue: 325000,
    collectedAmount: 0,
    assignedTo: 'Kavita Mehta',
    branch: 'Delhi NCR',
    createdDate: daysAgo(1),
    nextFollowUp: daysFromNow(2),
    notes: 'Demo completed for HR Director and Finance VP.',
    products: [
      { id: 'lp-5', name: 'Dilexora HRMS Core', qty: 1, price: 140000, discount: 0, tax: 18, status: 'Quoted' },
      { id: 'lp-6', name: 'Payroll & Compliance Pack', qty: 1, price: 95000, discount: 0, tax: 18, status: 'Quoted' },
    ],
  },
  {
    id: 'LD-1044',
    companyId: 'cmp-1',
    name: 'Suresh Reddy',
    companyName: 'Deccan Infra Projects',
    mobile: '9849078123',
    altMobile: '',
    email: 'suresh@deccaninfra.in',
    address: 'Hitech City Road 3',
    city: 'Hyderabad',
    state: 'Telangana',
    source: 'Referral',
    category: 'Implementation Services',
    priority: 'High',
    stage: 'Converted',
    dealValue: 540000,
    collectedAmount: 380000,
    assignedTo: 'Siddharth Rao',
    branch: 'Hyderabad Hub',
    createdDate: daysAgo(2),
    nextFollowUp: daysFromNow(5),
    notes: 'Phase 1 advance cleared; balance due on go-live.',
    products: [
      { id: 'lp-7', name: 'Enterprise ERP Bundle', qty: 1, price: 420000, discount: 0, tax: 18, status: 'Converted' },
      { id: 'lp-8', name: 'Custom Workflow Integration', qty: 1, price: 120000, discount: 0, tax: 18, status: 'Converted' },
    ],
  },
  {
    id: 'LD-1045',
    companyId: 'cmp-1',
    name: 'Pooja Bhatia',
    companyName: 'Verve Retail Group',
    mobile: '9871134560',
    altMobile: '',
    email: 'pooja@ververetail.co.in',
    address: 'DLF Phase 3',
    city: 'Gurugram',
    state: 'Haryana',
    source: 'Trade Expo',
    category: 'SMB Annual',
    priority: 'Medium',
    stage: 'Qualified',
    dealValue: 260000,
    collectedAmount: 0,
    assignedTo: 'Kavita Mehta',
    branch: 'Delhi NCR',
    createdDate: daysAgo(3),
    nextFollowUp: daysFromNow(1),
    notes: 'Met at SaaS India Expo. Needs store-level attendance tracking.',
    products: [
      { id: 'lp-9', name: 'Dilexora HRMS Core', qty: 1, price: 140000, discount: 0, tax: 18, status: 'Interested' },
      { id: 'lp-10', name: 'Field Sales Mobile App', qty: 2, price: 65000, discount: 10000, tax: 18, status: 'Interested' },
    ],
  },
  {
    id: 'LD-1046',
    companyId: 'cmp-1',
    name: 'Arvind Patel',
    companyName: 'Western Polymer Works',
    mobile: '9825098765',
    altMobile: '',
    email: 'arvind@westernpolymer.in',
    address: 'Lower Parel Business Park',
    city: 'Mumbai',
    state: 'Maharashtra',
    source: 'Cold Call',
    category: 'Enterprise SaaS',
    priority: 'Low',
    stage: 'Contacted',
    dealValue: 190000,
    collectedAmount: 0,
    assignedTo: 'Rohan Kulkarni',
    branch: 'Mumbai West',
    createdDate: daysAgo(5),
    nextFollowUp: daysFromNow(4),
    notes: 'Interested in Q1 migration after ERP audit.',
    products: [
      { id: 'lp-11', name: 'Dilexora CRM Suite', qty: 1, price: 185000, discount: 0, tax: 18, status: 'Pending' },
    ],
  },
  {
    id: 'LD-1047',
    companyId: 'cmp-1',
    name: 'Deepa Joshi',
    companyName: 'Zenith FinServe',
    mobile: '9845067891',
    altMobile: '',
    email: 'deepa.joshi@zenithfin.in',
    address: 'MG Road Prestige Plaza',
    city: 'Bengaluru',
    state: 'Karnataka',
    source: 'WhatsApp',
    category: 'Enterprise SaaS',
    priority: 'High',
    stage: 'Converted',
    dealValue: 390000,
    collectedAmount: 390000,
    assignedTo: 'Neha Verma',
    branch: 'Bengaluru HQ',
    createdDate: daysAgo(7),
    nextFollowUp: daysFromNow(14),
    notes: 'Converted with annual priority support package.',
    products: [
      { id: 'lp-12', name: 'Dilexora CRM Suite', qty: 1, price: 185000, discount: 0, tax: 18, status: 'Converted' },
      { id: 'lp-13', name: 'Dilexora HRMS Core', qty: 1, price: 140000, discount: 0, tax: 18, status: 'Converted' },
      { id: 'lp-14', name: 'Field Sales Mobile App', qty: 1, price: 65000, discount: 0, tax: 18, status: 'Converted' },
    ],
  },
  {
    id: 'LD-1048',
    companyId: 'cmp-1',
    name: 'Karan Malhotra',
    companyName: 'Skyline BuildTech',
    mobile: '9810022334',
    altMobile: '',
    email: 'karan@skylinebuild.in',
    address: 'Sector 62',
    city: 'Noida',
    state: 'Uttar Pradesh',
    source: 'Google Ads',
    category: 'SMB Annual',
    priority: 'Medium',
    stage: 'Interested',
    dealValue: 215000,
    collectedAmount: 0,
    assignedTo: 'Kavita Mehta',
    branch: 'Delhi NCR',
    createdDate: daysAgo(10),
    nextFollowUp: daysFromNow(0),
    notes: 'Needs custom quotation for 60 field engineers.',
    products: [
      { id: 'lp-15', name: 'Payroll & Compliance Pack', qty: 1, price: 95000, discount: 0, tax: 18, status: 'Interested' },
      { id: 'lp-16', name: 'Custom Workflow Integration', qty: 1, price: 120000, discount: 0, tax: 18, status: 'Interested' },
    ],
  },
  {
    id: 'LD-1049',
    companyId: 'cmp-1',
    name: 'Lakshmi Narayanan',
    companyName: 'Southern Agro Exports',
    mobile: '9849011223',
    altMobile: '',
    email: 'lakshmi@southernagro.in',
    address: 'Banjara Hills Road 12',
    city: 'Hyderabad',
    state: 'Telangana',
    source: 'Referral',
    category: 'Enterprise SaaS',
    priority: 'High',
    stage: 'Converted',
    dealValue: 450000,
    collectedAmount: 450000,
    assignedTo: 'Siddharth Rao',
    branch: 'Hyderabad Hub',
    createdDate: daysAgo(14),
    nextFollowUp: daysFromNow(10),
    notes: 'Referral from Deccan Infra; fast-tracked deployment.',
    products: [
      { id: 'lp-17', name: 'Enterprise ERP Bundle', qty: 1, price: 420000, discount: 0, tax: 18, status: 'Converted' },
    ],
  },
  {
    id: 'LD-1050',
    companyId: 'cmp-1',
    name: 'Nikhil Chatterjee',
    companyName: 'Horizon Pharma Labs',
    mobile: '9820145632',
    altMobile: '',
    email: 'rajesh.sharma@apexlogistics.in',
    address: 'BKC Wing C',
    city: 'Mumbai',
    state: 'Maharashtra',
    source: 'Website Form',
    category: 'Enterprise SaaS',
    priority: 'Medium',
    stage: 'New',
    dealValue: 185000,
    collectedAmount: 0,
    assignedTo: 'Rohan Kulkarni',
    branch: 'Mumbai West',
    createdDate: daysAgo(16),
    nextFollowUp: daysFromNow(0),
    notes: 'Potential duplicate phone/email submitted via web form.',
    products: [
      { id: 'lp-18', name: 'Dilexora CRM Suite', qty: 1, price: 185000, discount: 0, tax: 18, status: 'Pending' },
    ],
  },
  {
    id: 'LD-1051',
    companyId: 'cmp-1',
    name: 'Harish Venkatesh',
    companyName: 'Optima Cloud Systems',
    mobile: '9900112233',
    altMobile: '',
    email: 'harish@optimacloud.io',
    address: 'Indiranagar 100ft Rd',
    city: 'Bengaluru',
    state: 'Karnataka',
    source: 'LinkedIn',
    category: 'Enterprise SaaS',
    priority: 'High',
    stage: 'Proposal Sent',
    dealValue: 520000,
    collectedAmount: 0,
    assignedTo: 'Ananya Nair',
    branch: 'Bengaluru HQ',
    createdDate: daysAgo(28),
    nextFollowUp: daysFromNow(2),
    notes: 'Comparing Dilexora against two incumbent vendors.',
    products: [
      { id: 'lp-19', name: 'Enterprise ERP Bundle', qty: 1, price: 420000, discount: 20000, tax: 18, status: 'Quoted' },
    ],
  },
  {
    id: 'LD-1052',
    companyId: 'cmp-1',
    name: 'Shruti Agarwal',
    companyName: 'Metro Diagnostics',
    mobile: '9818877665',
    altMobile: '',
    email: 'shruti@metrodiag.in',
    address: 'Vasant Kunj',
    city: 'New Delhi',
    state: 'Delhi',
    source: 'Google Ads',
    category: 'SMB Annual',
    priority: 'Medium',
    stage: 'Converted',
    dealValue: 280000,
    collectedAmount: 210000,
    assignedTo: 'Kavita Mehta',
    branch: 'Delhi NCR',
    createdDate: daysAgo(35),
    nextFollowUp: daysFromNow(7),
    notes: 'Final milestone invoice overdue by 5 days.',
    products: [
      { id: 'lp-20', name: 'Dilexora HRMS Core', qty: 2, price: 140000, discount: 0, tax: 18, status: 'Converted' },
    ],
  },
  {
    id: 'LD-1053',
    companyId: 'cmp-1',
    name: 'Manoj Tiwari',
    companyName: 'Prime Steel Corp',
    mobile: '9822334455',
    altMobile: '',
    email: 'manoj@primesteel.in',
    address: 'MIDC Bhosari',
    city: 'Pune',
    state: 'Maharashtra',
    source: 'Trade Expo',
    category: 'Enterprise SaaS',
    priority: 'Low',
    stage: 'Lost',
    dealValue: 310000,
    collectedAmount: 0,
    assignedTo: 'Rohan Kulkarni',
    branch: 'Mumbai West',
    createdDate: daysAgo(45),
    nextFollowUp: '',
    notes: 'Postponed due to internal ERP freeze.',
    products: [
      { id: 'lp-21', name: 'Dilexora CRM Suite', qty: 1, price: 185000, discount: 0, tax: 18, status: 'Lost' },
    ],
  },
  {
    id: 'LD-1054',
    companyId: 'cmp-1',
    name: 'Divya Menon',
    companyName: 'Malabar Hospitality',
    mobile: '9845984512',
    altMobile: '',
    email: 'divya@malabarhotels.com',
    address: 'Koramangala 4th Block',
    city: 'Bengaluru',
    state: 'Karnataka',
    source: 'Referral',
    category: 'Enterprise SaaS',
    priority: 'High',
    stage: 'Converted',
    dealValue: 620000,
    collectedAmount: 620000,
    assignedTo: 'Neha Verma',
    branch: 'Bengaluru HQ',
    createdDate: daysAgo(62),
    nextFollowUp: daysFromNow(30),
    notes: '12 hotel properties onboarded cleanly.',
    products: [
      { id: 'lp-22', name: 'Enterprise ERP Bundle', qty: 1, price: 420000, discount: 0, tax: 18, status: 'Converted' },
      { id: 'lp-23', name: 'Dilexora HRMS Core', qty: 1, price: 140000, discount: 0, tax: 18, status: 'Converted' },
    ],
  },
  {
    id: 'LD-1055',
    companyId: 'cmp-1',
    name: 'Gautam Iyer',
    companyName: 'Beacon Energy Tech',
    mobile: '9849234567',
    altMobile: '',
    email: 'gautam@beaconenergy.in',
    address: 'Gachibowli Financial District',
    city: 'Hyderabad',
    state: 'Telangana',
    source: 'LinkedIn',
    category: 'Enterprise SaaS',
    priority: 'Medium',
    stage: 'Negotiation',
    dealValue: 375000,
    collectedAmount: 0,
    assignedTo: 'Siddharth Rao',
    branch: 'Hyderabad Hub',
    createdDate: daysAgo(75),
    nextFollowUp: daysFromNow(1),
    notes: 'Discount request pending manager review.',
    products: [
      { id: 'lp-24', name: 'Dilexora CRM Suite', qty: 1, price: 185000, discount: 0, tax: 18, status: 'Quoted' },
      { id: 'lp-25', name: 'Analytics BI Add-on', qty: 2, price: 75000, discount: 0, tax: 18, status: 'Quoted' },
    ],
  },
  {
    id: 'LD-1056',
    companyId: 'cmp-1',
    name: 'Anita Sawant',
    companyName: 'Coastal Freight Lines',
    mobile: '9820778899',
    altMobile: '',
    email: 'anita@coastalfreight.in',
    address: 'Vashi Sector 17',
    city: 'Navi Mumbai',
    state: 'Maharashtra',
    source: 'Website Form',
    category: 'SMB Annual',
    priority: 'High',
    stage: 'Converted',
    dealValue: 295000,
    collectedAmount: 295000,
    assignedTo: 'Rohan Kulkarni',
    branch: 'Mumbai West',
    createdDate: daysAgo(110),
    nextFollowUp: '',
    notes: 'Renewed automatically for FY26.',
    products: [
      { id: 'lp-26', name: 'Dilexora CRM Suite', qty: 1, price: 185000, discount: 0, tax: 18, status: 'Converted' },
    ],
  },
]

export const INITIAL_TASKS = [
  { id: 'TSK-201', title: 'Send revised SLA addendum to Kaveri Precision', leadId: 'LD-1042', customer: 'Meera Krishnan', assignedTo: 'Ananya Nair', dueDate: daysFromNow(0), priority: 'High', status: 'In Progress', category: 'Follow-up', description: 'Confirm uptime clause and data retention schedule.' },
  { id: 'TSK-202', title: 'Collect balance milestone from Metro Diagnostics', leadId: 'LD-1052', customer: 'Shruti Agarwal', assignedTo: 'Kavita Mehta', dueDate: daysAgo(2), priority: 'High', status: 'Overdue', category: 'Payment', description: 'Follow up with Accounts Payable for ₹70,000 balance.' },
  { id: 'TSK-203', title: 'Schedule technical discovery with NorthStar MedTech', leadId: 'LD-1043', customer: 'Vikramaditya Singh', assignedTo: 'Kavita Mehta', dueDate: daysFromNow(1), priority: 'Medium', status: 'Pending', category: 'Demo', description: 'Include payroll compliance architect on call.' },
  { id: 'TSK-204', title: 'Prepare 60-user mobile quote for Skyline BuildTech', leadId: 'LD-1048', customer: 'Karan Malhotra', assignedTo: 'Kavita Mehta', dueDate: daysFromNow(0), priority: 'Medium', status: 'Pending', category: 'Quotation', description: 'Apply annual volume tier pricing.' },
  { id: 'TSK-205', title: 'Review duplicate entry for Rajesh Sharma', leadId: 'LD-1050', customer: 'Nikhil Chatterjee', assignedTo: 'Rohan Kulkarni', dueDate: daysFromNow(0), priority: 'Low', status: 'Pending', category: 'Data Hygiene', description: 'Verify whether Horizon Pharma shares contact number.' },
  { id: 'TSK-206', title: 'Kickoff call with Deccan Infra implementation team', leadId: 'LD-1044', customer: 'Suresh Reddy', assignedTo: 'Siddharth Rao', dueDate: daysFromNow(2), priority: 'High', status: 'Completed', category: 'Onboarding', description: 'Assign CST owner and milestone calendar.' },
]

export const INITIAL_CALLS = [
  { id: 'CL-301', date: daysAgo(0), time: '10:15 AM', customer: 'Meera Krishnan', phone: '9845123490', outcome: 'Interested', notes: 'Confirmed legal review ends Thursday; requested final invoice draft.', nextFollowUp: daysFromNow(1), assignedTo: 'Ananya Nair' },
  { id: 'CL-302', date: daysAgo(0), time: '11:40 AM', customer: 'Karan Malhotra', phone: '9810022334', outcome: 'Callback Requested', notes: 'Asked for mobile app offline sync specs before pricing call.', nextFollowUp: daysFromNow(1), assignedTo: 'Kavita Mehta' },
  { id: 'CL-303', date: daysAgo(0), time: '02:20 PM', customer: 'Rajesh Sharma', phone: '9820145632', outcome: 'Connected', notes: 'Onboarding kickoff confirmed for Monday 10 AM.', nextFollowUp: daysFromNow(3), assignedTo: 'Rohan Kulkarni' },
  { id: 'CL-304', date: daysAgo(1), time: '04:05 PM', customer: 'Pooja Bhatia', phone: '9871134560', outcome: 'Connected', notes: 'Discussed store-wise roster requirements.', nextFollowUp: daysFromNow(2), assignedTo: 'Kavita Mehta' },
  { id: 'CL-305', date: daysAgo(1), time: '05:30 PM', customer: 'Gautam Iyer', phone: '9849234567', outcome: 'No Answer', notes: 'Left voicemail and sent summary email.', nextFollowUp: daysFromNow(1), assignedTo: 'Siddharth Rao' },
]

export const INITIAL_QUOTATIONS = [
  {
    id: 'QT-401',
    leadId: 'LD-1042',
    customer: 'Meera Krishnan',
    companyName: 'Kaveri Precision Tools',
    date: daysAgo(1),
    validUntil: daysFromNow(14),
    items: [
      { name: 'Dilexora CRM Suite', qty: 2, price: 185000, discount: 10000, tax: 18 },
      { name: 'Analytics BI Add-on', qty: 1, price: 75000, discount: 0, tax: 18 },
    ],
    total: 513300,
    status: 'Pending',
    assignedTo: 'Ananya Nair',
  },
  {
    id: 'QT-402',
    leadId: 'LD-1043',
    customer: 'Vikramaditya Singh',
    companyName: 'NorthStar MedTech',
    date: daysAgo(2),
    validUntil: daysFromNow(20),
    items: [
      { name: 'Dilexora HRMS Core', qty: 1, price: 140000, discount: 0, tax: 18 },
      { name: 'Payroll & Compliance Pack', qty: 1, price: 95000, discount: 0, tax: 18 },
    ],
    total: 277300,
    status: 'Sent',
    assignedTo: 'Kavita Mehta',
  },
  {
    id: 'QT-403',
    leadId: 'LD-1051',
    customer: 'Harish Venkatesh',
    companyName: 'Optima Cloud Systems',
    date: daysAgo(5),
    validUntil: daysFromNow(10),
    items: [
      { name: 'Enterprise ERP Bundle', qty: 1, price: 420000, discount: 20000, tax: 18 },
    ],
    total: 472000,
    status: 'Pending',
    assignedTo: 'Ananya Nair',
  },
  {
    id: 'QT-404',
    leadId: 'LD-1041',
    customer: 'Rajesh Sharma',
    companyName: 'Apex Logistics India',
    date: daysAgo(4),
    validUntil: daysFromNow(25),
    items: [
      { name: 'Enterprise ERP Bundle', qty: 1, price: 420000, discount: 0, tax: 18 },
      { name: 'Onboarding & Data Migration', qty: 2, price: 110000, discount: 0, tax: 18 },
    ],
    total: 755200,
    status: 'Approved',
    assignedTo: 'Rohan Kulkarni',
  },
]

export const INITIAL_DAY_CLOSINGS = [
  { id: 'DC-501', employee: 'Rohan Kulkarni', branch: 'Mumbai West', date: daysAgo(0), leadsAssigned: 12, callsCompleted: 18, followUpsCompleted: 9, newLeads: 4, quotations: 2, convertedDeals: 1, collectionAmount: 640000, pendingTasks: 2, remarks: 'Strong closure on Apex Logistics multi-branch rollout.', status: 'Pending' },
  { id: 'DC-502', employee: 'Ananya Nair', branch: 'Bengaluru HQ', date: daysAgo(0), leadsAssigned: 15, callsCompleted: 22, followUpsCompleted: 11, newLeads: 5, quotations: 3, convertedDeals: 0, collectionAmount: 150000, pendingTasks: 3, remarks: 'Kaveri Precision advance received; legal addendum underway.', status: 'Approved' },
  { id: 'DC-503', employee: 'Kavita Mehta', branch: 'Delhi NCR', date: daysAgo(1), leadsAssigned: 14, callsCompleted: 16, followUpsCompleted: 8, newLeads: 3, quotations: 2, convertedDeals: 0, collectionAmount: 0, pendingTasks: 4, remarks: 'Follow-ups scheduled for Metro Diagnostics overdue milestone.', status: 'Pending' },
]

export const INITIAL_PRICE_REQUESTS = [
  { id: 'PR-601', leadId: 'LD-1055', customer: 'Beacon Energy Tech', product: 'Analytics BI Add-on', currentPrice: 150000, requestedPrice: 127500, discountPct: 15, reason: 'Strategic energy client bundling with CRM Suite.', approver: 'Dilip Kumar', status: 'Pending', date: daysAgo(1) },
  { id: 'PR-602', leadId: 'LD-1042', customer: 'Kaveri Precision Tools', product: 'Dilexora CRM Suite', currentPrice: 370000, requestedPrice: 360000, discountPct: 2.7, reason: 'Early sign-off incentive for Q4 close.', approver: 'Ananya Nair', status: 'Approved', date: daysAgo(3) },
  { id: 'PR-603', leadId: 'LD-1051', customer: 'Optima Cloud Systems', product: 'Enterprise ERP Bundle', currentPrice: 420000, requestedPrice: 380000, discountPct: 9.5, reason: 'Competitive counter-offer matching incumbent quote.', approver: 'Dilip Kumar', status: 'Pending', date: daysAgo(0) },
]

export const INITIAL_CST_ALLOCATIONS = [
  { id: 'CST-701', account: 'Apex Logistics India', manager: 'Ananya Nair', targetRecords: 40, allocated: 40, completed: 34, status: 'Active', branch: 'Mumbai West' },
  { id: 'CST-702', account: 'Deccan Infra Projects', manager: 'Siddharth Rao', targetRecords: 30, allocated: 28, completed: 19, status: 'Active', branch: 'Hyderabad Hub' },
  { id: 'CST-703', account: 'Malabar Hospitality', manager: 'Neha Verma', targetRecords: 25, allocated: 25, completed: 25, status: 'Completed', branch: 'Bengaluru HQ' },
]

export const INITIAL_PRODUCTION_APPROVALS = [
  { id: 'PRD-801', request: 'Apex Logistics Custom Connector', team: 'Integrations Squad', requestedBy: 'Rohan Kulkarni', date: daysAgo(0), status: 'Pending', remarks: 'Awaiting API security checklist sign-off.' },
  { id: 'PRD-802', request: 'Deccan Infra Biometric Sync', team: 'Platform Core', requestedBy: 'Siddharth Rao', date: daysAgo(2), status: 'Approved', remarks: 'Approved for staging deployment.' },
]

export const INITIAL_EMPLOYEES = [
  { id: 'EMP-001', name: 'Dilip Kumar', department: 'Management', designation: 'Managing Director', branch: 'Bengaluru HQ', type: 'Full-Time Permanent', email: 'dilip@dilexora.com', phone: '9845011220', joiningDate: '2021-04-01', salary: 280000, manager: 'Board', status: 'Active', emergencyContact: '9845011200' },
  { id: 'EMP-002', name: 'Ananya Nair', department: 'Sales & Revenue', designation: 'Regional Sales Head', branch: 'Bengaluru HQ', type: 'Full-Time Permanent', email: 'ananya@dilexora.com', phone: '9845022331', joiningDate: '2022-01-15', salary: 165000, manager: 'Dilip Kumar', status: 'Active', emergencyContact: '9845022300' },
  { id: 'EMP-003', name: 'Rohan Kulkarni', department: 'Operations & CST', designation: 'Branch Head', branch: 'Mumbai West', type: 'Full-Time Permanent', email: 'rohan@dilexora.com', phone: '9820044512', joiningDate: '2022-06-10', salary: 145000, manager: 'Dilip Kumar', status: 'Active', emergencyContact: '9820044500' },
  { id: 'EMP-004', name: 'Kavita Mehta', department: 'Sales & Revenue', designation: 'Senior Account Executive', branch: 'Delhi NCR', type: 'Full-Time Permanent', email: 'kavita@dilexora.com', phone: '9811077823', joiningDate: '2023-02-01', salary: 98000, manager: 'Ananya Nair', status: 'Active', emergencyContact: '9811077800' },
  { id: 'EMP-005', name: 'Siddharth Rao', department: 'Sales & Revenue', designation: 'Account Executive', branch: 'Hyderabad Hub', type: 'Full-Time Permanent', email: 'siddharth@dilexora.com', phone: '9849055109', joiningDate: '2023-07-12', salary: 88000, manager: 'Ananya Nair', status: 'Active', emergencyContact: '9849055100' },
  { id: 'EMP-006', name: 'Priya Menon', department: 'Human Resources', designation: 'Head of People', branch: 'Bengaluru HQ', type: 'Full-Time Permanent', email: 'priya@dilexora.com', phone: '9845099145', joiningDate: '2022-03-08', salary: 138000, manager: 'Dilip Kumar', status: 'Active', emergencyContact: '9845099100' },
  { id: 'EMP-007', name: 'Vikram Deshmukh', department: 'Finance & Legal', designation: 'Financial Controller', branch: 'Mumbai West', type: 'Full-Time Permanent', email: 'vikram@dilexora.com', phone: '9820033198', joiningDate: '2022-09-01', salary: 155000, manager: 'Dilip Kumar', status: 'Active', emergencyContact: '9820033100' },
  { id: 'EMP-008', name: 'Arjun Subramanian', department: 'Engineering', designation: 'Lead Software Engineer', branch: 'Bengaluru HQ', type: 'Full-Time Permanent', email: 'arjun@dilexora.com', phone: '9900445511', joiningDate: '2021-11-20', salary: 190000, manager: 'Dilip Kumar', status: 'Active', emergencyContact: '9900445500' },
  { id: 'EMP-009', name: 'Neha Verma', department: 'Sales & Revenue', designation: 'Inside Sales Lead', branch: 'Bengaluru HQ', type: 'Full-Time Permanent', email: 'neha@dilexora.com', phone: '9845066210', joiningDate: '2024-01-10', salary: 76000, manager: 'Ananya Nair', status: 'Active', emergencyContact: '9845066200' },
  { id: 'EMP-010', name: 'Tanvi Saxena', department: 'Engineering', designation: 'UI/UX Product Designer', branch: 'Delhi NCR', type: 'Contractual', email: 'tanvi@dilexora.com', phone: '9811033445', joiningDate: '2024-04-02', salary: 92000, manager: 'Arjun Subramanian', status: 'On Leave', emergencyContact: '9811033400' },
]

export const INITIAL_ATTENDANCE = [
  { id: 'AT-1', employeeId: 'EMP-001', employee: 'Dilip Kumar', branch: 'Bengaluru HQ', date: daysAgo(0), checkIn: '09:12', checkOut: '', hours: 'In Progress', status: 'Present', overtime: '0h' },
  { id: 'AT-2', employeeId: 'EMP-002', employee: 'Ananya Nair', branch: 'Bengaluru HQ', date: daysAgo(0), checkIn: '09:04', checkOut: '', hours: 'In Progress', status: 'Present', overtime: '0h' },
  { id: 'AT-3', employeeId: 'EMP-003', employee: 'Rohan Kulkarni', branch: 'Mumbai West', date: daysAgo(0), checkIn: '09:42', checkOut: '', hours: 'In Progress', status: 'Late', overtime: '0h' },
  { id: 'AT-4', employeeId: 'EMP-004', employee: 'Kavita Mehta', branch: 'Delhi NCR', date: daysAgo(0), checkIn: '08:58', checkOut: '', hours: 'In Progress', status: 'Present', overtime: '0h' },
  { id: 'AT-5', employeeId: 'EMP-005', employee: 'Siddharth Rao', branch: 'Hyderabad Hub', date: daysAgo(0), checkIn: '09:15', checkOut: '', hours: 'In Progress', status: 'Present', overtime: '0h' },
  { id: 'AT-6', employeeId: 'EMP-006', employee: 'Priya Menon', branch: 'Bengaluru HQ', date: daysAgo(0), checkIn: '09:01', checkOut: '', hours: 'In Progress', status: 'Present', overtime: '0h' },
  { id: 'AT-7', employeeId: 'EMP-010', employee: 'Tanvi Saxena', branch: 'Delhi NCR', date: daysAgo(0), checkIn: '—', checkOut: '—', hours: '0h', status: 'On Leave', overtime: '0h' },
]

export const INITIAL_LEAVES = [
  { id: 'LV-901', employee: 'Tanvi Saxena', department: 'Engineering', type: 'Sick Leave', from: daysAgo(0), to: daysFromNow(1), days: 2, reason: 'Viral fever recovery.', status: 'Approved', approver: 'Arjun Subramanian' },
  { id: 'LV-902', employee: 'Siddharth Rao', department: 'Sales & Revenue', type: 'Casual Leave', from: daysFromNow(5), to: daysFromNow(6), days: 2, reason: 'Family wedding in Vizag.', status: 'Pending', approver: 'Ananya Nair' },
  { id: 'LV-903', employee: 'Neha Verma', department: 'Sales & Revenue', type: 'Earned Leave', from: daysFromNow(12), to: daysFromNow(16), days: 5, reason: 'Annual vacation.', status: 'Pending', approver: 'Ananya Nair' },
  { id: 'LV-904', employee: 'Vikram Deshmukh', department: 'Finance & Legal', type: 'Casual Leave', from: daysAgo(8), to: daysAgo(8), days: 1, reason: 'Personal bank work.', status: 'Approved', approver: 'Dilip Kumar' },
]

export const INITIAL_JOBS = [
  { id: 'JOB-1', title: 'Enterprise Account Executive', department: 'Sales & Revenue', branch: 'Mumbai West', openings: 2, applicants: 34, status: 'Open', postedDate: daysAgo(12) },
  { id: 'JOB-2', title: 'Senior Full-Stack Engineer', department: 'Engineering', branch: 'Bengaluru HQ', openings: 3, applicants: 58, status: 'Open', postedDate: daysAgo(9) },
  { id: 'JOB-3', title: 'HR Operations Specialist', department: 'Human Resources', branch: 'Delhi NCR', openings: 1, applicants: 19, status: 'Open', postedDate: daysAgo(5) },
  { id: 'JOB-4', title: 'Financial Planning Analyst', department: 'Finance & Legal', branch: 'Mumbai West', openings: 1, applicants: 22, status: 'Closed', postedDate: daysAgo(28) },
]

export const INITIAL_CANDIDATES = [
  { id: 'CND-1', name: 'Aarav Kulkarni', job: 'Enterprise Account Executive', experience: '6 yrs', stage: 'Interview', rating: 'Strong', phone: '9820455661' },
  { id: 'CND-2', name: 'Riya Kapoor', job: 'Senior Full-Stack Engineer', experience: '5 yrs', stage: 'Offer', rating: 'Strong', phone: '9900233445' },
  { id: 'CND-3', name: 'Sameer Khan', job: 'HR Operations Specialist', experience: '4 yrs', stage: 'Screening', rating: 'Good', phone: '9811455220' },
  { id: 'CND-4', name: 'Ishita Banerjee', job: 'Senior Full-Stack Engineer', experience: '7 yrs', stage: 'Technical Round', rating: 'Strong', phone: '9845112990' },
]

export const INITIAL_GOALS = [
  { id: 'GL-1', employee: 'Ananya Nair', goal: 'Hit ₹2.4Cr Q4 SaaS ARR target', kpi: 'Quarterly Bookings', progress: 84, dueDate: daysFromNow(18), status: 'On Track' },
  { id: 'GL-2', employee: 'Rohan Kulkarni', goal: 'Reduce lead response SLA under 2 hours', kpi: 'Avg First Response', progress: 91, dueDate: daysFromNow(14), status: 'On Track' },
  { id: 'GL-3', employee: 'Arjun Subramanian', goal: 'Deliver HRMS mobile punch module v2', kpi: 'Release Readiness', progress: 68, dueDate: daysFromNow(25), status: 'At Risk' },
  { id: 'GL-4', employee: 'Priya Menon', goal: 'Close 6 open roles within 35-day SLA', kpi: 'Time to Hire', progress: 76, dueDate: daysFromNow(20), status: 'On Track' },
]

export const INITIAL_PROJECTS = [
  { id: 'PRJ-01', name: 'Apex Logistics ERP Rollout', category: 'Implementation', manager: 'Rohan Kulkarni', budget: 640000, spent: 390000, progress: 72, startDate: daysAgo(25), endDate: daysFromNow(35), status: 'Active', teamSize: 6 },
  { id: 'PRJ-02', name: 'Deccan Infra HRMS + Biometrics', category: 'Implementation', manager: 'Siddharth Rao', budget: 540000, spent: 260000, progress: 54, startDate: daysAgo(18), endDate: daysFromNow(42), status: 'Active', teamSize: 5 },
  { id: 'PRJ-03', name: 'Malabar Hospitality Portal', category: 'Custom Dev', manager: 'Arjun Subramanian', budget: 620000, spent: 580000, progress: 94, startDate: daysAgo(60), endDate: daysFromNow(7), status: 'Review', teamSize: 4 },
  { id: 'PRJ-04', name: 'Dilexora Mobile App 2.0', category: 'Product', manager: 'Arjun Subramanian', budget: 850000, spent: 410000, progress: 48, startDate: daysAgo(40), endDate: daysFromNow(75), status: 'Active', teamSize: 7 },
]

export const INITIAL_INVOICES = [
  { id: 'INV-2026-01', customer: 'Apex Logistics India', date: daysAgo(0), dueDate: daysFromNow(15), amount: 640000, paid: 640000, status: 'Paid', branch: 'Mumbai West' },
  { id: 'INV-2026-02', customer: 'Deccan Infra Projects', date: daysAgo(2), dueDate: daysFromNow(12), amount: 540000, paid: 380000, status: 'Partial', branch: 'Hyderabad Hub' },
  { id: 'INV-2026-03', customer: 'Zenith FinServe', date: daysAgo(7), dueDate: daysFromNow(23), amount: 390000, paid: 390000, status: 'Paid', branch: 'Bengaluru HQ' },
  { id: 'INV-2026-04', customer: 'Metro Diagnostics', date: daysAgo(35), dueDate: daysAgo(5), amount: 280000, paid: 210000, status: 'Overdue', branch: 'Delhi NCR' },
  { id: 'INV-2026-05', customer: 'Southern Agro Exports', date: daysAgo(14), dueDate: daysFromNow(16), amount: 450000, paid: 450000, status: 'Paid', branch: 'Hyderabad Hub' },
  { id: 'INV-2026-06', customer: 'Kaveri Precision Tools', date: daysAgo(0), dueDate: daysFromNow(10), amount: 485000, paid: 150000, status: 'Partial', branch: 'Bengaluru HQ' },
]

export const INITIAL_EXPENSES = [
  { id: 'EXP-1', category: 'Cloud Hosting', vendor: 'Google Cloud India', date: daysAgo(3), amount: 84000, status: 'Paid', branch: 'Bengaluru HQ' },
  { id: 'EXP-2', category: 'Marketing & Ads', vendor: 'Google Ads', date: daysAgo(5), amount: 145000, status: 'Paid', branch: 'Bengaluru HQ' },
  { id: 'EXP-3', category: 'Office Lease', vendor: 'Prestige Commercial', date: daysAgo(1), amount: 220000, status: 'Pending', branch: 'Mumbai West' },
  { id: 'EXP-4', category: 'Travel & Client Visits', vendor: 'Corporate Desk', date: daysAgo(6), amount: 38500, status: 'Paid', branch: 'Delhi NCR' },
  { id: 'EXP-5', category: 'Software Subscriptions', vendor: 'Slack / Workspace', date: daysAgo(9), amount: 46200, status: 'Paid', branch: 'Bengaluru HQ' },
]

export const INITIAL_VENDORS = [
  { id: 'VND-1', name: 'Google Cloud India', category: 'Infrastructure', contact: 'billing@cloud-india.example', totalSpend: 1020000, status: 'Active' },
  { id: 'VND-2', name: 'Prestige Commercial', category: 'Facilities', contact: 'lease@prestige.example', totalSpend: 2640000, status: 'Active' },
  { id: 'VND-3', name: 'Meridian Payroll Advisory', category: 'Compliance', contact: 'ops@meridian.example', totalSpend: 380000, status: 'Active' },
]

export const INITIAL_ACTIVITIES = [
  { id: 'ACT-1', time: '12 mins ago', actor: 'Rohan Kulkarni', action: 'converted lead Apex Logistics India (₹6.40L)', module: 'CRM' },
  { id: 'ACT-2', time: '38 mins ago', actor: 'Ananya Nair', action: 'sent quotation QT-401 to Kaveri Precision Tools', module: 'CRM' },
  { id: 'ACT-3', time: '1 hr ago', actor: 'Priya Menon', action: 'approved Sick Leave request LV-901 for Tanvi Saxena', module: 'HRMS' },
  { id: 'ACT-4', time: '2 hrs ago', actor: 'Vikram Deshmukh', action: 'recorded partial payment ₹3.80L from Deccan Infra', module: 'Finance' },
  { id: 'ACT-5', time: '4 hrs ago', actor: 'Kavita Mehta', action: 'logged call update with Skyline BuildTech', module: 'CRM' },
]

export const INITIAL_NOTIFICATIONS = [
  { id: 'NT-1', title: 'Price approval requested', detail: 'Optima Cloud Systems requested 9.5% discount (PR-603).', time: '15m ago', read: false },
  { id: 'NT-2', title: 'Overdue invoice alert', detail: 'Metro Diagnostics balance of ₹70,000 is 5 days overdue.', time: '1h ago', read: false },
  { id: 'NT-3', title: 'Leave request awaiting review', detail: 'Siddharth Rao requested 2 days Casual Leave.', time: '3h ago', read: true },
  { id: 'NT-4', title: 'Duplicate lead flagged', detail: 'LD-1050 shares phone/email with LD-1041.', time: '5h ago', read: true },
]

export const INITIAL_ROLES = [
  'Super Admin',
  'Company Owner',
  'Company Admin',
  'Branch Manager',
  'CRM Manager',
  'Sales Executive',
  'HR Manager',
  'HR Executive',
  'Project Manager',
  'Finance Manager',
  'Employee',
]

export const PERMISSION_MODULES = ['CRM', 'Leads', 'Quotations', 'HRMS', 'Payroll', 'Projects', 'Finance', 'Reports', 'AI Assistant', 'Administration']
export const PERMISSION_ACTIONS = ['View', 'Create', 'Edit', 'Delete', 'Approve', 'Export']

export function createInitialPermissions() {
  const matrix = {}
  INITIAL_ROLES.forEach((role) => {
    matrix[role] = {}
    PERMISSION_MODULES.forEach((mod) => {
      const isTop = ['Super Admin', 'Company Owner', 'Company Admin'].includes(role)
      matrix[role][mod] = {
        View: isTop || true,
        Create: isTop || (role.includes('CRM') && ['CRM', 'Leads', 'Quotations'].includes(mod)) || (role.includes('HR') && ['HRMS', 'Payroll'].includes(mod)) || (role === 'Sales Executive' && ['Leads', 'Quotations'].includes(mod)) || (role === 'Project Manager' && mod === 'Projects') || (role === 'Finance Manager' && mod === 'Finance'),
        Edit: isTop || (role.includes('Manager') && mod !== 'Administration'),
        Delete: isTop,
        Approve: isTop || (role === 'CRM Manager' && ['Leads', 'Quotations'].includes(mod)) || (role === 'HR Manager' && ['HRMS', 'Payroll'].includes(mod)) || (role === 'Finance Manager' && mod === 'Finance'),
        Export: isTop || role.includes('Manager'),
      }
    })
  })
  return matrix
}
