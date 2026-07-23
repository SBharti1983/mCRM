export const MOCK_KPIS = [
  {
    id: 'kpi-1',
    title: 'Active Leads',
    unitLabel: 'Active Leads',
    value: '42',
    change: '+14%',
    vsPeriod: 'vs last week',
    trend: 'up',
    subtitle: '12 high-intent HNW buyers',
    icon: 'Users',
    sparkline: [24, 38, 32, 58, 48, 72, 94]
  },
  {
    id: 'kpi-2',
    title: 'Pipeline Value',
    unitLabel: 'Pipeline Value',
    value: '$28.4M',
    change: '+$4.2M',
    vsPeriod: 'vs last month',
    trend: 'up',
    subtitle: '8 active deal stages',
    icon: 'DollarSign',
    sparkline: [18.2, 21.0, 19.5, 24.2, 23.8, 26.5, 28.4]
  },
  {
    id: 'kpi-3',
    title: 'Avg. Closing Speed',
    unitLabel: 'Avg Closing',
    value: '18 Days',
    change: '-3 days',
    vsPeriod: 'vs benchmark 24d',
    trend: 'up',
    subtitle: 'Pipedrive benchmark 24d',
    icon: 'Zap',
    sparkline: [28, 25, 24, 22, 20, 19, 18]
  },
  {
    id: 'kpi-4',
    title: 'Target Conversion',
    unitLabel: 'Conversion Rate',
    value: '34.2%',
    change: '+5.1%',
    vsPeriod: 'vs target 30%',
    trend: 'up',
    subtitle: 'Q3 target: 30.0%',
    icon: 'BarChart3',
    sparkline: [22.4, 25.0, 24.1, 28.5, 29.8, 31.5, 34.2]
  }
];

export const MOCK_STAGES = [
  { id: 'prospect', name: 'New Prospect', count: 8, totalValue: '$12.5M', color: '#64748B' },
  { id: 'viewing', name: 'Viewing Scheduled', count: 5, totalValue: '$18.2M', color: '#2563EB' },
  { id: 'negotiation', name: 'In Negotiation', count: 4, totalValue: '$14.0M', color: '#2563EB' },
  { id: 'closing', name: 'Contract / Closing', count: 3, totalValue: '$9.8M', color: '#16A34A' }
];

export const MOCK_LEADS = [
  {
    id: 'lead-101',
    name: 'Aarav Mehta',
    company: 'Mehta Capital',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    email: 'aarav.mehta@mehtacapital.in',
    phone: '+91 98200 41029',
    budget: '$4.5M - $6.0M (₹38 Cr)',
    location: 'Worli Sea Face / Malabar Hill',
    intentScore: 94,
    urgency: 'High Priority',
    lastContacted: '12m ago',
    nextMeeting: 'Tomorrow 11 AM',
    aiRecommendation: 'Send Penthouse Proposal',
    status: 'Hot Lead',
    stage: 'viewing',
    lastContact: '12 mins ago',
    source: 'Private Referral',
    nextAction: 'Send 3D Tour for Sky Penthouse 12A',
    timeline: [
      { id: 't1', time: 'Today, 17:40', text: 'WhatsApp sent: Sky Penthouse 12A Video Tour', type: 'whatsapp' },
      { id: 't2', time: 'Yesterday, 14:15', text: 'Phone Call (14 mins) - Discussed private pool & sea view requirements', type: 'call' },
      { id: 't3', time: '2026-07-20', text: 'Site Visit Completed at Worli Sky Villa', type: 'meeting' },
      { id: 't4', time: '2026-07-19', text: 'Email Sent: Comprehensive Sea Face Property Portfolio', type: 'email' }
    ],
    matchedProperties: [
      { name: 'Sky Villa Penthouse 12A', location: 'Worli Sea Face, Mumbai', price: '$5,250,000 (₹43.5 Cr)', beds: 4, baths: 5, sqft: '5,400 sqft' },
      { name: 'The Sovereign Sea Estate', location: 'Malabar Hill, Mumbai', price: '$5,900,000 (₹48.8 Cr)', beds: 5, baths: 6, sqft: '6,800 sqft' }
    ]
  },
  {
    id: 'lead-102',
    name: 'Priya Sharma',
    company: 'Sharma Luxe Group',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    email: 'priya@sharmaluxe.in',
    phone: '+91 98110 89240',
    budget: '$8.0M - $10.0M (₹65 Cr)',
    location: 'DLF Golf Links, Gurgaon',
    intentScore: 88,
    urgency: 'Immediate Action',
    lastContacted: '2h ago',
    nextMeeting: 'Fri 2:30 PM',
    aiRecommendation: 'Draft Counter-Offer NOC',
    status: 'High Intent',
    stage: 'negotiation',
    lastContact: '2 hours ago',
    source: 'Direct Web Inquiry',
    nextAction: 'Draft Counter-Offer NOC document',
    timeline: [
      { id: 't5', time: 'Today, 15:30', text: 'Received LOI offer document ($8.4M)', type: 'email' },
      { id: 't6', time: '2026-07-21', text: 'In-Person Meeting with Private Architect', type: 'meeting' },
      { id: 't7', time: '2026-07-20', text: 'WhatsApp Voice Note (2 mins): Financing confirmation', type: 'whatsapp' }
    ],
    matchedProperties: [
      { name: 'Palma Royale Golf Villa', location: 'DLF Golf Links, Gurgaon', price: '$8,750,000 (₹72.4 Cr)', beds: 6, baths: 7, sqft: '8,200 sqft' }
    ]
  },
  {
    id: 'lead-103',
    name: 'Rohan Verma',
    company: 'Verma Tech Ventures',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    email: 'rohan@vermatech.io',
    phone: '+91 98711 90210',
    budget: '$3.0M - $4.0M (₹28 Cr)',
    location: 'Bandra West / Pali Hill',
    intentScore: 82,
    urgency: 'Warm Prospect',
    lastContacted: '1d ago',
    nextMeeting: 'Today 4:00 PM',
    aiRecommendation: 'Confirm Site Viewing',
    status: 'Scheduled',
    stage: 'prospect',
    lastContact: '1 day ago',
    source: 'Instagram Ad Campaign',
    nextAction: 'Confirm Thursday 11 AM Site Visit',
    timeline: [
      { id: 't8', time: 'Yesterday, 11:00', text: 'Phone Call (8 mins) - Initial Pali Hill Loft Inquiry', type: 'call' },
      { id: 't9', time: '2026-07-21', text: 'Email Sent: Digital Brochure & Floorplans', type: 'email' }
    ],
    matchedProperties: [
      { name: 'Pali Hill Luxury Duplex', location: 'Pali Hill, Bandra West', price: '$3,400,000 (₹28.1 Cr)', beds: 3, baths: 3, sqft: '3,100 sqft' }
    ]
  },
  {
    id: 'lead-104',
    name: 'Ananya Singhania',
    company: 'Singhania Heritage',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    email: 'ananya@singhania.in',
    phone: '+91 98990 09124',
    budget: '$6.5M - $7.5M (₹55 Cr)',
    location: 'Lutyens Delhi',
    intentScore: 91,
    urgency: 'High Priority',
    lastContacted: '3h ago',
    nextMeeting: 'Mon 10:00 AM',
    aiRecommendation: 'Send Digital Brochure',
    status: 'Closing',
    stage: 'closing',
    lastContact: '3 hours ago',
    source: 'VIP Event',
    nextAction: 'Finalize Escrow Instructions',
    timeline: [
      { id: 't10', time: 'Today, 12:15', text: 'Legal Escrow agreement review', type: 'email' }
    ],
    matchedProperties: [
      { name: 'Lutyens Bungalow Estate', location: 'Prithviraj Road, New Delhi', price: '$7,200,000 (₹59.6 Cr)', beds: 4, baths: 5, sqft: '4,800 sqft' }
    ]
  }
];

export const MOCK_ACTIVITIES = [
  {
    id: 'act-1',
    type: 'meeting',
    title: 'Private Viewing - Sky Villa 12A',
    client: 'Rohan Verma',
    time: 'Today, 19:00 PM',
    location: 'Downtown Beverly Hills',
    status: 'Upcoming',
    category: 'today'
  },
  {
    id: 'act-2',
    type: 'call',
    title: 'Contract Negotiation Call',
    client: 'Sophia Laurent',
    time: 'Today, 20:30 PM',
    location: 'Phone Call (Direct)',
    status: 'Scheduled',
    category: 'today'
  },
  {
    id: 'act-3',
    type: 'whatsapp',
    title: 'Send Custom Digital Pitchbook',
    client: 'Marcus Chen',
    time: 'Tomorrow, 10:00 AM',
    location: 'WhatsApp Direct',
    status: 'Pending',
    category: 'tomorrow'
  },
  {
    id: 'act-4',
    type: 'email',
    title: 'Send Revised LOI Contract PDF',
    client: 'Sophia Laurent',
    time: 'Tomorrow, 14:30 PM',
    location: 'Email (Encrypted)',
    status: 'Pending',
    category: 'tomorrow'
  },
  {
    id: 'act-5',
    type: 'meeting',
    title: 'In-Person Coffee & Deed Review',
    client: 'Elena Rostova',
    time: 'Friday, 11:00 AM',
    location: 'Four Seasons Lounge',
    status: 'Confirmed',
    category: 'week'
  },
  {
    id: 'act-6',
    type: 'call',
    title: 'Quarterly Investment Portfolio Catchup',
    client: 'Rohan Verma',
    time: 'Saturday, 15:00 PM',
    location: 'Phone Call',
    status: 'Scheduled',
    category: 'week'
  }
];
