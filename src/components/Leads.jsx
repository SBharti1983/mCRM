import React, { useState } from 'react';
import {
  Search,
  Plus,
  Upload,
  Bell,
  Inbox,
  Flame,
  MessageSquare,
  Crown,
  Tag,
  ShieldCheck,
  Sparkles,
  X,
  Filter,
  Phone,
  Mail,
  Calendar,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  MoreVertical,
  Building,
  CheckCircle2,
  Clock,
  Send,
  Eye,
  Grid,
  List,
  Bot,
  ArrowRight,
  MapPin,
  DollarSign,
  TrendingUp,
  FileText,
  MessageCircle,
  Sparkle
} from 'lucide-react';

export function Leads({ leads = [], onSelectLead, onOpenQuickActions, viewType = 'all' }) {
  const [selectedLeadId, setSelectedLeadId] = useState('lead-1');
  const [searchQuery, setSearchQuery] = useState('');
  const [showInsightsBanner, setShowInsightsBanner] = useState(true);
  const [viewMode, setViewMode] = useState('list');
  const [selectedFilter, setSelectedFilter] = useState('all');

  // AI Insights Carousel Data List
  const aiInsightsList = [
    {
      id: 1,
      badge: '💡 AI Conversion Priority',
      badgeBg: '#DCFCE7',
      badgeColor: '#15803D',
      badgeBorder: '#86EFAC',
      text: '3 luxury buyers (Rohan, Sophia, Marcus) have >90% intent score & are predicted to close within 7 days.'
    },
    {
      id: 2,
      badge: '⚠️ SLA Inactivity Warning',
      badgeBg: '#FEF2F2',
      badgeColor: '#DC2626',
      badgeBorder: '#FECACA',
      text: '2 buyers have had no agent response in over 24 hours — automated outreach recommended.'
    },
    {
      id: 3,
      badge: '🏠 High Engagement Alert',
      badgeBg: '#F5F3FF',
      badgeColor: '#7C3AED',
      badgeBorder: '#DDD6FE',
      text: 'Rohan Verma opened Sky Villa Penthouse 12A brochure 4 times in the past 3 hours.'
    },
    {
      id: 4,
      badge: '⚡ Proposal Tracking',
      badgeBg: '#EFF6FF',
      badgeColor: '#2563EB',
      badgeBorder: '#BFDBFE',
      text: 'Sophia Laurent reviewed the $5.2M proposal PDF twice today & triggered an AI follow-up alert.'
    }
  ];

  const [insightIndex, setInsightIndex] = useState(0);
  const [isInsightFading, setIsInsightFading] = useState(false);

  // AI Search Placeholder Prompts Rotation List
  const leadSearchPrompts = [
    'Search... or ask: Find buyers interested in penthouses',
    'Search... or ask: Show inactive VIPs',
    'Search... or ask: Who is likely to close this week?',
    'Search... or ask: High intent buyers over $5M'
  ];

  const [leadPromptIndex, setLeadPromptIndex] = useState(0);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setLeadPromptIndex(prev => (prev + 1) % leadSearchPrompts.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [leadSearchPrompts.length]);

  // Expanded Leads roster matching the uploaded reference screenshot
  const fullLeadRoster = [
    {
      id: 'lead-1',
      name: 'Rohan Verma',
      tag: 'VIP',
      tagType: 'purple',
      title: 'Luxury Investor',
      location: 'Beverly Hills, CA',
      phone: '+1 (310) 555-0192',
      email: 'alex.wright@email.com',
      budget: '$4.5M - $6.0M',
      aiScore: 98,
      aiRating: 'Very High',
      lastContact: '2h ago',
      lastContactType: 'phone',
      recommendedAction: 'Send Proposal',
      actionType: 'primary',
      intent: 'Very High ↑',
      timelineDays: '14 Days',
      probability: '94%',
      stage: 'Proposal Sent',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      timeline: [
        { time: 'Today, 9:15 AM', text: 'Rohan has viewed the penthouse brochure four times this week. AI predicts a 94% likelihood of booking a site visit within 3 days.', icon: Eye, color: '#3B82F6' },
        { time: 'Yesterday, 6:40 PM', text: 'Rohan opened WhatsApp proposal & responded in 3 minutes, demonstrating urgent buying intent.', icon: MessageSquare, color: '#10B981' },
        { time: 'Yesterday, 11:20 AM', text: 'Spent 14 minutes exploring Sky Villa Penthouse 3D interactive floorplans.', icon: Building, color: '#8B5CF6' },
        { time: '3 days ago', text: 'Agent completed 12-minute phone call covering custom financing options.', icon: Phone, color: '#F59E0B' },
        { time: '5 days ago', text: 'AI generated personalized proposal email & tracked 2 re-opens.', icon: FileText, color: '#6366F1' }
      ],
      suggestedProperties: [
        {
          id: 'prop-1',
          name: 'Sky Villa Penthouse',
          location: 'Beverly Hills, CA',
          price: '$5,250,000',
          specs: '4 Beds • 5.5 Baths • 6,200 sqft',
          match: '94% Match',
          image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80'
        },
        {
          id: 'prop-2',
          name: 'Ocean Crest Villa',
          location: 'Malibu, CA',
          price: '$4,850,000',
          specs: '4 Beds • 5 Baths • 5,800 sqft',
          match: '91% Match',
          image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=400&q=80'
        },
        {
          id: 'prop-3',
          name: 'Hollywood Hills Estate',
          location: 'Los Angeles, CA',
          price: '$6,250,000',
          specs: '5 Beds • 6.5 Baths • 7,200 sqft',
          match: '89% Match',
          image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80'
        }
      ]
    },
    {
      id: 'lead-2',
      name: 'Sophia Laurent',
      tag: '🔥',
      tagType: 'orange',
      title: 'Entrepreneur',
      location: 'Miami, FL',
      phone: '+1 (305) 555-0812',
      email: 'sophia.l@laurent.com',
      budget: '$3.5M - $5.0M',
      aiScore: 92,
      aiRating: 'Very High',
      lastContact: '1d ago',
      lastContactType: 'chat',
      recommendedAction: 'Schedule Tour',
      actionType: 'outline',
      intent: 'High ↑',
      timelineDays: '7 Days',
      probability: '88%',
      stage: 'Site Visit Scheduled',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
      timeline: [
        { time: 'Today, 10:30 AM', text: 'Sophia requested a private Saturday walkthrough. AI recommends confirming penthouse access 24h prior.', icon: Calendar, color: '#10B981' },
        { time: 'Yesterday, 2:15 PM', text: 'Downloaded Miami Waterfront floorplans PDF & shared link with family co-buyer.', icon: FileText, color: '#3B82F6' }
      ],
      suggestedProperties: [
        {
          id: 'prop-4',
          name: 'Biscayne Bay Penthouse',
          location: 'Miami, FL',
          price: '$4,200,000',
          specs: '3 Beds • 4 Baths • 4,500 sqft',
          match: '96% Match',
          image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80'
        }
      ]
    },
    {
      id: 'lead-3',
      name: 'Marcus Chen',
      tag: null,
      title: 'Tech Executive',
      location: 'Tribeca, New York',
      phone: '+1 (212) 555-9341',
      email: 'm.chen@techcorp.io',
      budget: '$3.0M - $4.0M',
      aiScore: 82,
      aiRating: 'High',
      lastContact: '1d ago',
      lastContactType: 'phone',
      recommendedAction: 'Send Brochure',
      actionType: 'outline',
      intent: 'Medium ↑',
      timelineDays: '21 Days',
      probability: '78%',
      stage: 'Initial Contact',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      timeline: [
        { time: 'Yesterday, 4:00 PM', text: 'Inquired about Tribeca Loft', icon: MessageSquare, color: '#3B82F6' }
      ],
      suggestedProperties: [
        {
          id: 'prop-5',
          name: 'Tribeca Historic Loft',
          location: 'New York, NY',
          price: '$3,850,000',
          specs: '3 Beds • 3.5 Baths • 3,400 sqft',
          match: '90% Match',
          image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=400&q=80'
        }
      ]
    },
    {
      id: 'lead-4',
      name: 'Elena Rostova',
      tag: 'VIP',
      tagType: 'purple',
      title: 'Family Office',
      location: 'Dubai Marina, UAE',
      phone: '+971 50 555 4921',
      email: 'elena@rostovafamily.ae',
      budget: '$6.0M - $8.0M',
      aiScore: 91,
      aiRating: 'Very High',
      lastContact: '3h ago',
      lastContactType: 'chat',
      recommendedAction: 'Schedule Tour',
      actionType: 'outline',
      intent: 'Very High ↑',
      timelineDays: '10 Days',
      probability: '92%',
      stage: 'Negotiation',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      timeline: [
        { time: 'Today, 11:00 AM', text: 'Reviewed contract terms with legal team', icon: ShieldCheck, color: '#8B5CF6' }
      ],
      suggestedProperties: [
        {
          id: 'prop-6',
          name: 'Palm Jumeirah Waterfront Villa',
          location: 'Dubai, UAE',
          price: '$7,500,000',
          specs: '6 Beds • 7 Baths • 8,500 sqft',
          match: '95% Match',
          image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=400&q=80'
        }
      ]
    },
    {
      id: 'lead-5',
      name: 'Sarah Rostova',
      tag: null,
      title: 'Investor',
      location: 'Dubai Marina, UAE',
      phone: '+971 50 555 9812',
      email: 'sarah.r@investments.com',
      budget: '$5.0M - $7.5M',
      aiScore: 96,
      aiRating: 'Very High',
      lastContact: '12m ago',
      lastContactType: 'phone',
      recommendedAction: 'Send Proposal',
      actionType: 'outline',
      intent: 'Very High ↑',
      timelineDays: '5 Days',
      probability: '95%',
      stage: 'Proposal Sent',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      timeline: [
        { time: 'Today, 12:15 PM', text: 'Called agent to ask about payment plan', icon: Phone, color: '#10B981' }
      ],
      suggestedProperties: [
        {
          id: 'prop-7',
          name: 'Downtown Dubai Penthouse',
          location: 'Dubai, UAE',
          price: '$6,400,000',
          specs: '5 Beds • 6 Baths • 6,800 sqft',
          match: '97% Match',
          image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=400&q=80'
        }
      ]
    }
  ];

  const baseRoster = viewType === 'nurture'
    ? fullLeadRoster.filter(l => l.category === 'nurture' || l.id === 'lead-1' || l.id === 'lead-2' || l.id === 'lead-4' || l.tagType === 'purple')
    : viewType === 'lost'
    ? fullLeadRoster.filter(l => l.category === 'lost' || l.id === 'lead-3' || l.aiScore < 85)
    : fullLeadRoster;

  const leadRoster = baseRoster.filter(l => {
    // Search Query Matching
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchName = l.name.toLowerCase().includes(q);
      const matchLoc = l.location.toLowerCase().includes(q);
      const matchTitle = l.title.toLowerCase().includes(q);
      const matchBudget = l.budget.toLowerCase().includes(q);
      const matchTag = l.tag ? l.tag.toLowerCase().includes(q) : false;
      const matchPenthouse = q.includes('penthouse') ? (l.location.toLowerCase().includes('penthouse') || JSON.stringify(l).toLowerCase().includes('penthouse')) : false;
      const matchVip = q.includes('vip') ? (l.tag === 'VIP' || l.tagType === 'purple') : false;
      const matchClose = q.includes('close') ? (parseInt(l.probability) >= 90 || l.aiScore >= 90) : false;
      const match5m = q.includes('5m') ? (l.budget.includes('5') || l.budget.includes('6') || l.budget.includes('8') || l.budget.includes('10')) : false;

      if (!matchName && !matchLoc && !matchTitle && !matchBudget && !matchTag && !matchPenthouse && !matchVip && !matchClose && !match5m) {
        return false;
      }
    }

    // AI Filter Pill Selection
    if (selectedFilter === 'high_intent') return l.aiScore >= 90;
    if (selectedFilter === 'cooling_down') return l.lastContact.includes('1d') || l.lastContact.includes('2d') || l.lastContact.includes('3d') || l.aiScore < 85;
    if (selectedFilter === 'awaiting_followup') return l.recommendedAction.includes('Call') || l.recommendedAction.includes('Proposal') || l.recommendedAction.includes('Send');
    if (selectedFilter === 'tour_scheduled') return l.recommendedAction.includes('Tour') || l.stage.includes('Tour') || l.timeline.some(t => t.text.toLowerCase().includes('tour') || t.text.toLowerCase().includes('view'));
    if (selectedFilter === 'ready_to_close') return parseInt(l.probability) >= 90 || l.stage.includes('Proposal');
    return true;
  });

  const activeLead = leadRoster.find(l => l.id === selectedLeadId) || leadRoster[0];

  const pageTitle = viewType === 'nurture'
    ? '🌱 Nurture Leads Workspace'
    : viewType === 'lost'
    ? '📁 Lost Leads Archive'
    : '👥 Lead Management & AI Intent Intelligence';

  const pageSubtitle = viewType === 'nurture'
    ? 'Long-term client nurture pipeline & re-engagement workflows'
    : viewType === 'lost'
    ? 'Inactive and archived lead profiles for win-back campaigns'
    : 'Real-time buyer tracking, deal scoring, and automated engagement';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)', width: '100%' }}>
      
      {/* 1. Page Header Bar */}
      <div className="leads-header-banner" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 'var(--space-4)',
        paddingBottom: 'var(--space-2)'
      }}>
        <div>
          <h1 style={{ fontSize: 'clamp(18px, 4vw, 22px)', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em', margin: 0 }}>
            {pageTitle}
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0, marginTop: '2px' }}>
            {pageSubtitle}
          </p>
        </div>

        {/* Search Bar & Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          {/* Global Search Bar with AI Suggestions */}
          <div className="leads-search-wrap" style={{ position: 'relative', width: '360px' }}>
            <Sparkles size={15} className="pulse-ai" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#6366F1', zIndex: 2 }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 220)}
              placeholder={leadSearchPrompts[leadPromptIndex]}
              style={{
                width: '100%',
                height: '38px',
                paddingLeft: '34px',
                paddingRight: '42px',
                fontSize: '12px',
                fontWeight: 600,
                borderRadius: 'var(--radius-md)',
                border: isSearchFocused ? '1.5px solid #6366F1' : '1px solid var(--border)',
                boxShadow: isSearchFocused ? '0 0 14px rgba(99, 102, 241, 0.2)' : 'none',
                backgroundColor: 'var(--surface-card)',
                color: 'var(--text-main)',
                outline: 'none',
                transition: 'all 0.2s ease'
              }}
            />
            <span style={{
              position: 'absolute',
              right: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              fontSize: '10px',
              fontWeight: 700,
              padding: '2px 5px',
              borderRadius: '4px',
              backgroundColor: 'var(--border-light)',
              color: 'var(--text-muted)'
            }}>
              ⌘K
            </span>

            {/* AI Search Suggestion Dropdown Panel */}
            {isSearchFocused && !searchQuery && (
              <div style={{
                position: 'absolute',
                top: 'calc(100% + 6px)',
                left: 0,
                right: 0,
                backgroundColor: 'var(--surface-card, #FFFFFF)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid #CBD5E1',
                boxShadow: '0 12px 32px rgba(0, 0, 0, 0.15)',
                padding: '10px',
                zIndex: 40,
                display: 'flex',
                flexDirection: 'column',
                gap: '4px'
              }}>
                <div style={{ fontSize: '10px', fontWeight: 800, color: '#6366F1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Sparkles size={11} /> Suggested AI Prompts:
                </div>

                {[
                  { text: 'Find buyers interested in penthouses', icon: '🏠' },
                  { text: 'Show inactive VIPs', icon: '👑' },
                  { text: 'Who is likely to close this week?', icon: '⚡' },
                  { text: 'High intent buyers over $5M', icon: '💰' }
                ].map((sug, idx) => (
                  <button
                    key={idx}
                    onMouseDown={() => setSearchQuery(sug.text)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '7px 10px',
                      borderRadius: '6px',
                      border: 'none',
                      backgroundColor: 'transparent',
                      color: 'var(--text-main)',
                      fontSize: '11.5px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'background-color 0.15s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#EFF6FF'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <span style={{ fontSize: '13px' }}>{sug.icon}</span>
                    <span>{sug.text}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Import Leads Button */}
          <button className="btn btn-outline" style={{ height: '38px', padding: '0 14px', fontSize: '12px', gap: '6px', borderRadius: 'var(--radius-md)' }}>
            <Upload size={14} />
            <span>Import Leads</span>
          </button>

          {/* + Add Lead Primary Button */}
          <button className="btn btn-primary" style={{
            height: '38px',
            padding: '0 16px',
            fontSize: '12px',
            gap: '6px',
            borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, #7C3AED 0%, #6366F1 100%)',
            color: '#FFFFFF',
            fontWeight: 700,
            border: 'none',
            boxShadow: '0 4px 14px rgba(124, 58, 237, 0.35)'
          }}>
            <Plus size={15} />
            <span>Add Lead</span>
            <ChevronDown size={13} style={{ marginLeft: '2px', opacity: 0.8 }} />
          </button>
        </div>
      </div>

      {/* 2. Top Metric Cards Row (6 Compact Cards) */}
      <div className="leads-filter-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 'var(--space-3)' }}>
        {/* Card 1: AI Queue */}
        <div style={{ padding: '8px 12px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface-card)', border: '1px solid var(--border)', boxShadow: 'var(--shadow)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
            <div style={{ width: '24px', height: '24px', borderRadius: '6px', backgroundColor: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563EB' }}>
              <Inbox size={13} />
            </div>
            <span style={{ fontSize: '10px', fontWeight: 700, color: '#10B981' }}>↑ 12%</span>
          </div>
          <div style={{ fontSize: '10.5px', fontWeight: 600, color: 'var(--text-muted)', lineHeight: '1.2' }}>AI Queue</div>
          <div style={{ fontSize: '17px', fontWeight: 800, color: 'var(--text-main)', margin: '1px 0 1px 0', lineHeight: '1.2' }}>18</div>
          <div style={{ fontSize: '9.5px', color: 'var(--text-subtle)', lineHeight: '1.2' }}>Requires follow-up</div>
        </div>

        {/* Card 2: Hot Leads */}
        <div style={{ padding: '8px 12px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface-card)', border: '1px solid var(--border)', boxShadow: 'var(--shadow)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
            <div style={{ width: '24px', height: '24px', borderRadius: '6px', backgroundColor: '#FEF2F2', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#EF4444' }}>
              <Flame size={13} />
            </div>
            <span style={{ fontSize: '10px', fontWeight: 700, color: '#10B981' }}>↑ 25%</span>
          </div>
          <div style={{ fontSize: '10.5px', fontWeight: 600, color: 'var(--text-muted)', lineHeight: '1.2' }}>Hot Leads</div>
          <div style={{ fontSize: '17px', fontWeight: 800, color: 'var(--text-main)', margin: '1px 0 1px 0', lineHeight: '1.2' }}>8</div>
          <div style={{ fontSize: '9.5px', color: 'var(--text-subtle)', lineHeight: '1.2' }}>High intent buyers</div>
        </div>

        {/* Card 3: Active Leads */}
        <div style={{ padding: '8px 12px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface-card)', border: '1px solid var(--border)', boxShadow: 'var(--shadow)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
            <div style={{ width: '24px', height: '24px', borderRadius: '6px', backgroundColor: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10B981' }}>
              <MessageSquare size={13} />
            </div>
            <span style={{ fontSize: '10px', fontWeight: 700, color: '#10B981' }}>↑ 8%</span>
          </div>
          <div style={{ fontSize: '10.5px', fontWeight: 600, color: 'var(--text-muted)', lineHeight: '1.2' }}>Active Leads</div>
          <div style={{ fontSize: '17px', fontWeight: 800, color: 'var(--text-main)', margin: '1px 0 1px 0', lineHeight: '1.2' }}>42</div>
          <div style={{ fontSize: '9.5px', color: 'var(--text-subtle)', lineHeight: '1.2' }}>Engaged this month</div>
        </div>

        {/* Card 4: VIP Buyers */}
        <div style={{ padding: '8px 12px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface-card)', border: '1px solid var(--border)', boxShadow: 'var(--shadow)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
            <div style={{ width: '24px', height: '24px', borderRadius: '6px', backgroundColor: '#F3E8FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8B5CF6' }}>
              <Crown size={13} />
            </div>
            <span style={{ fontSize: '10px', fontWeight: 700, color: '#10B981' }}>↑ 15%</span>
          </div>
          <div style={{ fontSize: '10.5px', fontWeight: 600, color: 'var(--text-muted)', lineHeight: '1.2' }}>VIP Buyers</div>
          <div style={{ fontSize: '17px', fontWeight: 800, color: 'var(--text-main)', margin: '1px 0 1px 0', lineHeight: '1.2' }}>6</div>
          <div style={{ fontSize: '9.5px', color: 'var(--text-subtle)', lineHeight: '1.2' }}>High value prospects</div>
        </div>

        {/* Card 5: Ready to Close */}
        <div style={{ padding: '8px 12px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface-card)', border: '1px solid var(--border)', boxShadow: 'var(--shadow)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
            <div style={{ width: '24px', height: '24px', borderRadius: '6px', backgroundColor: '#FEF3C7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F59E0B' }}>
              <Tag size={13} />
            </div>
            <span style={{ fontSize: '10px', fontWeight: 700, color: '#10B981' }}>↑ 40%</span>
          </div>
          <div style={{ fontSize: '10.5px', fontWeight: 600, color: 'var(--text-muted)', lineHeight: '1.2' }}>Ready to Close</div>
          <div style={{ fontSize: '17px', fontWeight: 800, color: 'var(--text-main)', margin: '1px 0 1px 0', lineHeight: '1.2' }}>5</div>
          <div style={{ fontSize: '9.5px', color: 'var(--text-subtle)', lineHeight: '1.2' }}>In closing stage</div>
        </div>

        {/* Card 6: Closed Leads */}
        <div style={{ padding: '8px 12px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface-card)', border: '1px solid var(--border)', boxShadow: 'var(--shadow)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
            <div style={{ width: '24px', height: '24px', borderRadius: '6px', backgroundColor: '#E0F2FE', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0EA5E9' }}>
              <ShieldCheck size={13} />
            </div>
            <span style={{ fontSize: '10px', fontWeight: 700, color: '#10B981' }}>↑ 18%</span>
          </div>
          <div style={{ fontSize: '10.5px', fontWeight: 600, color: 'var(--text-muted)', lineHeight: '1.2' }}>Closed Leads</div>
          <div style={{ fontSize: '17px', fontWeight: 800, color: 'var(--text-main)', margin: '1px 0 1px 0', lineHeight: '1.2' }}>120</div>
          <div style={{ fontSize: '9.5px', color: 'var(--text-subtle)', lineHeight: '1.2' }}>This quarter</div>
        </div>
      </div>

      {/* 3. AI Insights Carousel Banner */}
      {showInsightsBanner && (
        <div
          className="ai-insights-carousel"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 16px',
            borderRadius: 'var(--radius-md)',
            backgroundColor: '#F8FAFC',
            border: '1px solid #CBD5E1',
            boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
            fontSize: '12.5px',
            position: 'relative',
            width: '100%',
            boxSizing: 'border-box',
            transition: 'all 0.2s ease'
          }}
        >
          {/* Left: Sparkles Header + Slide Content */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 800, color: '#6366F1', flexShrink: 0 }}>
              <Sparkles size={16} className="pulse-ai" />
              <span>AI Insight #{insightIndex + 1}:</span>
            </div>

            {/* Slide Content with Fade Transition */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              opacity: isInsightFading ? 0.2 : 1,
              transition: 'opacity 0.2s ease',
              flex: 1,
              minWidth: 0
            }}>
              <span style={{
                fontSize: '10px',
                fontWeight: 800,
                padding: '2px 8px',
                borderRadius: '9999px',
                backgroundColor: aiInsightsList[insightIndex].badgeBg,
                color: aiInsightsList[insightIndex].badgeColor,
                border: `1px solid ${aiInsightsList[insightIndex].badgeBorder}`,
                whiteSpace: 'nowrap',
                flexShrink: 0
              }}>
                {aiInsightsList[insightIndex].badge}
              </span>
              <span style={{ fontWeight: 600, color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {aiInsightsList[insightIndex].text}
              </span>
            </div>
          </div>

          {/* Right: Dot Indicators + Nav Controls + Close Button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
            {/* Slide Indicator Dots */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              {aiInsightsList.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setIsInsightFading(true);
                    setTimeout(() => {
                      setInsightIndex(idx);
                      setIsInsightFading(false);
                    }, 150);
                  }}
                  style={{
                    width: idx === insightIndex ? '16px' : '6px',
                    height: '6px',
                    borderRadius: '9999px',
                    backgroundColor: idx === insightIndex ? '#6366F1' : '#CBD5E1',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  title={`Go to Insight #${idx + 1}`}
                />
              ))}
            </div>

            {/* Chevron Controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
              <button
                onClick={() => {
                  setIsInsightFading(true);
                  setTimeout(() => {
                    setInsightIndex(prev => (prev - 1 + aiInsightsList.length) % aiInsightsList.length);
                    setIsInsightFading(false);
                  }, 150);
                }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '2px', display: 'flex', alignItems: 'center' }}
              >
                <ChevronLeft size={14} />
              </button>
              <button
                onClick={() => {
                  setIsInsightFading(true);
                  setTimeout(() => {
                    setInsightIndex(prev => (prev + 1) % aiInsightsList.length);
                    setIsInsightFading(false);
                  }, 150);
                }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '2px', display: 'flex', alignItems: 'center' }}
              >
                <ChevronRight size={14} />
              </button>
            </div>

            <button
              onClick={() => setShowInsightsBanner(false)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748B', display: 'flex', alignItems: 'center', padding: '2px' }}
              title="Dismiss banner"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      {/* 4. Filter & Toolbar Control Bar */}
      <div className="leads-filter-toolbar" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        {/* AI Filter Pill Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
          {[
            { id: 'all', label: 'All Leads' },
            { id: 'high_intent', label: '🔥 High Intent' },
            { id: 'cooling_down', label: '⚠️ Cooling Down' },
            { id: 'awaiting_followup', label: '📞 Awaiting Follow-up' },
            { id: 'tour_scheduled', label: '🏠 Tour Scheduled' },
            { id: 'ready_to_close', label: '💰 Ready to Close' }
          ].map((flt) => {
            const isActive = selectedFilter === flt.id;
            return (
              <button
                key={flt.id}
                onClick={() => setSelectedFilter(flt.id)}
                style={{
                  height: '30px',
                  padding: '0 12px',
                  fontSize: '11px',
                  fontWeight: isActive ? 800 : 600,
                  borderRadius: '9999px',
                  backgroundColor: isActive ? '#2563EB' : 'var(--surface-card)',
                  color: isActive ? '#FFFFFF' : 'var(--text-main)',
                  border: isActive ? 'none' : '1px solid var(--border)',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  boxShadow: isActive ? '0 2px 8px rgba(37, 99, 235, 0.3)' : 'none',
                  transition: 'all 0.15s ease'
                }}
              >
                {flt.label}
              </button>
            );
          })}
        </div>

        {/* Right Controls: Sort & View Mode */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Sort: <strong>AI Priority ⌄</strong></span>
          <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'var(--surface-card)', border: '1px solid var(--border)', borderRadius: '6px', padding: '2px' }}>
            <button
              onClick={() => setViewMode('list')}
              style={{
                height: '28px',
                width: '28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '4px',
                border: 'none',
                backgroundColor: viewMode === 'list' ? 'var(--accent-light)' : 'transparent',
                color: viewMode === 'list' ? 'var(--accent)' : 'var(--text-muted)',
                cursor: 'pointer'
              }}
            >
              <List size={15} />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              style={{
                height: '28px',
                width: '28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '4px',
                border: 'none',
                backgroundColor: viewMode === 'grid' ? 'var(--accent-light)' : 'transparent',
                color: viewMode === 'grid' ? 'var(--accent)' : 'var(--text-muted)',
                cursor: 'pointer'
              }}
            >
              <Grid size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* 5. Split View Section (Left Lead Roster + Right Detail Overview Panel) */}
      <div className="leads-split-grid" style={{ display: 'grid', gridTemplateColumns: '440px 1fr', gap: 'var(--space-4)', alignItems: 'start' }}>
        
        {/* Left Column: Lead Cards List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {leadRoster.map((lead) => {
            const isSelected = lead.id === selectedLeadId;
            return (
              <div
                key={lead.id}
                onClick={() => {
                  setSelectedLeadId(lead.id);
                  if (onSelectLead) onSelectLead(lead);
                }}
                style={{
                  padding: '14px 14px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: isSelected ? '#EFF6FF' : 'var(--surface-card)',
                  border: isSelected ? '1.5px solid #60A5FA' : '1px solid var(--border)',
                  boxShadow: isSelected ? '0 8px 24px rgba(37, 99, 235, 0.12)' : '0 2px 8px rgba(0, 0, 0, 0.03)',
                  transform: isSelected ? 'scale(1.01)' : 'none',
                  cursor: 'pointer',
                  transition: 'all 0.18s cubic-bezier(0.16, 1, 0.3, 1)',
                  position: 'relative',
                  zIndex: isSelected ? 5 : 1
                }}
                onMouseEnter={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.backgroundColor = '#F8FAFC';
                    e.currentTarget.style.borderColor = '#93C5FD';
                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(37, 99, 235, 0.12)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.backgroundColor = 'var(--surface-card)';
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.03)';
                    e.currentTarget.style.transform = 'none';
                  }
                }}
              >
                {/* 4px Blue Left Accent Bar for Selected Row */}
                {isSelected && (
                  <div style={{
                    position: 'absolute',
                    left: 0,
                    top: '4px',
                    bottom: '4px',
                    width: '4px',
                    backgroundColor: '#2563EB',
                    borderRadius: '0 4px 4px 0',
                    boxShadow: '0 0 8px rgba(37, 99, 235, 0.4)'
                  }} />
                )}

                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px' }}>
                  {/* Lead Info Left */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <img
                      src={lead.avatar}
                      alt={lead.name}
                      style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--border)' }}
                    />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontSize: '13px', fontWeight: 800, color: '#0F172A' }}>{lead.name}</span>
                        {lead.tag && (
                          <span style={{
                            fontSize: '10px',
                            fontWeight: 700,
                            padding: '1px 6px',
                            borderRadius: '4px',
                            backgroundColor: lead.tagType === 'purple' ? '#F3E8FF' : '#FEF2F2',
                            color: lead.tagType === 'purple' ? '#8B5CF6' : '#EF4444'
                          }}>
                            {lead.tag}
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748B' }}>{lead.title}</div>
                      <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '2px' }}>
                        📍 {lead.location} • <strong>{lead.budget}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Right Score & Action Button */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                    {/* Hero AI Score Badge */}
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '4px 10px',
                      borderRadius: '10px',
                      backgroundColor: lead.aiScore >= 90 ? '#ECFDF5' : lead.aiScore >= 80 ? '#EFF6FF' : '#FFFBEB',
                      border: `1px solid ${lead.aiScore >= 90 ? '#A7F3D0' : lead.aiScore >= 80 ? '#BFDBFE' : '#FDE68A'}`,
                      minWidth: '92px'
                    }}>
                      <div style={{ fontSize: '20px', fontWeight: 900, color: lead.aiScore >= 90 ? '#059669' : lead.aiScore >= 80 ? '#2563EB' : '#D97706', lineHeight: 1, letterSpacing: '-0.02em' }}>
                        {lead.aiScore}
                      </div>
                      <div style={{ fontSize: '9.5px', fontWeight: 800, color: 'var(--text-main)', marginTop: '2px', whiteSpace: 'nowrap' }}>
                        {lead.aiRating.includes('Intent') ? lead.aiRating : `${lead.aiRating} Intent`}
                      </div>
                      <div style={{ fontSize: '9px', color: '#F59E0B', marginTop: '1px', letterSpacing: '1px', lineHeight: 1 }}>
                        {'★'.repeat(lead.aiScore >= 90 ? 5 : lead.aiScore >= 80 ? 4 : 3)}
                      </div>
                    </div>

                    <div style={{ fontSize: '10px', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '3px' }}>
                      {lead.lastContactType === 'phone' ? <Phone size={10} /> : <MessageSquare size={10} />}
                      <span>{lead.lastContact}</span>
                    </div>

                    {/* Recommended Action Button */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          alert(`Executing "${lead.recommendedAction}" for ${lead.name}`);
                        }}
                        style={{
                          height: '28px',
                          padding: '0 10px',
                          fontSize: '10.5px',
                          fontWeight: 700,
                          borderRadius: '6px',
                          cursor: 'pointer',
                          backgroundColor: isSelected ? '#2563EB' : 'transparent',
                          color: isSelected ? '#FFFFFF' : '#2563EB',
                          border: isSelected ? 'none' : '1px solid #BFDBFE',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        {lead.recommendedAction}
                      </button>
                      <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94A3B8', padding: '2px' }}>
                        <MoreVertical size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Selected Lead Detail Overview Panel (Generous Premium Spacing) */}
        <div style={{
          padding: '24px 24px',
          borderRadius: 'var(--radius-lg)',
          backgroundColor: 'var(--surface-card)',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow)',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px'
        }}>
          {/* Header Row */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', paddingBottom: '20px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <img
                src={activeLead.avatar}
                alt={activeLead.name}
                style={{ width: '58px', height: '58px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--accent)' }}
              />
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <h2 style={{ fontSize: '19px', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>{activeLead.name}</h2>
                  {activeLead.tag && (
                    <span style={{ fontSize: '11px', fontWeight: 700, padding: '3px 9px', borderRadius: '10px', backgroundColor: '#F3E8FF', color: '#8B5CF6' }}>
                      {activeLead.tag}
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '3px' }}>
                  {activeLead.title} • 📍 {activeLead.location}
                </div>
                <div style={{ fontSize: '11.5px', color: 'var(--text-subtle)', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <span>📞 {activeLead.phone}</span>
                  <span>✉️ {activeLead.email}</span>
                </div>
              </div>
            </div>

            {/* AI Score Badge Top Right (Hero Visual Impact) */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '8px 16px',
              borderRadius: '12px',
              backgroundColor: activeLead.aiScore >= 90 ? '#ECFDF5' : activeLead.aiScore >= 80 ? '#EFF6FF' : '#FFFBEB',
              border: `1px solid ${activeLead.aiScore >= 90 ? '#A7F3D0' : activeLead.aiScore >= 80 ? '#BFDBFE' : '#FDE68A'}`,
              boxShadow: '0 4px 14px rgba(0,0,0,0.04)',
              minWidth: '106px'
            }}>
              <div style={{ fontSize: '28px', fontWeight: 900, color: activeLead.aiScore >= 90 ? '#059669' : activeLead.aiScore >= 80 ? '#2563EB' : '#D97706', lineHeight: 1, letterSpacing: '-0.03em' }}>
                {activeLead.aiScore}
              </div>
              <div style={{ fontSize: '11.5px', fontWeight: 800, color: 'var(--text-main)', marginTop: '4px', whiteSpace: 'nowrap' }}>
                {activeLead.aiRating.includes('Intent') ? activeLead.aiRating : `${activeLead.aiRating} Intent`}
              </div>
              <div style={{ fontSize: '10.5px', color: '#F59E0B', marginTop: '2px', letterSpacing: '1.5px', lineHeight: 1 }}>
                {'★'.repeat(activeLead.aiScore >= 90 ? 5 : activeLead.aiScore >= 80 ? 4 : 3)}
              </div>
            </div>
          </div>

          {/* Key Metrics Grid (5 KPI Cards) */}
          <div className="leads-detail-kpi-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px' }}>
            <div style={{ padding: '12px 14px', borderRadius: '8px', backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '10.5px', fontWeight: 600, color: 'var(--text-muted)' }}>Budget</div>
              <div style={{ fontSize: '13.5px', fontWeight: 800, color: 'var(--text-main)', marginTop: '4px' }}>{activeLead.budget}</div>
            </div>
            <div style={{ padding: '12px 14px', borderRadius: '8px', backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '10.5px', fontWeight: 600, color: 'var(--text-muted)' }}>Buying Intent</div>
              <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#10B981', marginTop: '4px' }}>{activeLead.intent}</div>
            </div>
            <div style={{ padding: '12px 14px', borderRadius: '8px', backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '10.5px', fontWeight: 600, color: 'var(--text-muted)' }}>Timeline</div>
              <div style={{ fontSize: '13.5px', fontWeight: 800, color: 'var(--text-main)', marginTop: '4px' }}>{activeLead.timelineDays}</div>
            </div>
            <div style={{ padding: '12px 14px', borderRadius: '8px', backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '10.5px', fontWeight: 600, color: 'var(--text-muted)' }}>Probability</div>
              <div style={{ fontSize: '13.5px', fontWeight: 800, color: 'var(--text-main)', marginTop: '4px' }}>{activeLead.probability}</div>
            </div>
            <div style={{ padding: '12px 14px', borderRadius: '8px', backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE' }}>
              <div style={{ fontSize: '10.5px', fontWeight: 600, color: '#2563EB' }}>Stage</div>
              <div style={{ fontSize: '12.5px', fontWeight: 800, color: '#1D4ED8', marginTop: '4px' }}>{activeLead.stage}</div>
            </div>
          </div>

          {/* Sub-split Section: AI Timeline & Actions & Suggested Properties */}
          <div className="leads-detail-split" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', paddingTop: '8px' }}>
            
            {/* Left: AI Timeline */}
            <div style={{ padding: '18px 18px', borderRadius: 'var(--radius-lg)', backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--text-main)' }}>AI Timeline</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {activeLead.timeline?.map((item, idx) => {
                  const text = (item.text || '').toLowerCase();
                  let icon = Clock;
                  let emoji = '⏱️';
                  let color = '#2563EB';
                  let bg = '#EFF6FF';
                  let border = '#BFDBFE';
                  let badgeLabel = 'Activity';

                  if (text.includes('proposal') || text.includes('brochure') || text.includes('pdf')) {
                    icon = FileText; emoji = '📄'; color = '#2563EB'; bg = '#EFF6FF'; border = '#BFDBFE'; badgeLabel = 'Proposal Viewed';
                  } else if (text.includes('property') || text.includes('penthouse') || text.includes('villa') || text.includes('page')) {
                    icon = Building; emoji = '🏠'; color = '#7C3AED'; bg = '#F5F3FF'; border = '#DDD6FE'; badgeLabel = 'Property Viewed';
                  } else if (text.includes('call') || text.includes('agent called') || text.includes('phone')) {
                    icon = Phone; emoji = '📞'; color = '#059669'; bg = '#ECFDF5'; border = '#A7F3D0'; badgeLabel = 'Call Completed';
                  } else if (text.includes('whatsapp') || text.includes('chat') || text.includes('responded')) {
                    icon = MessageSquare; emoji = '💬'; color = '#10B981'; bg = '#DCFCE7'; border = '#86EFAC'; badgeLabel = 'WhatsApp Sent';
                  } else if (text.includes('ai') || text.includes('email') || text.includes('generated')) {
                    icon = Sparkles; emoji = '🤖'; color = '#6366F1'; bg = '#EEF2FF'; border = '#C7D2FE'; badgeLabel = 'AI Email Sent';
                  } else if (text.includes('tour') || text.includes('viewing') || text.includes('visit') || text.includes('schedule')) {
                    icon = Calendar; emoji = '📅'; color = '#D97706'; bg = '#FEF3C7'; border = '#FDE68A'; badgeLabel = 'Tour Booked';
                  }

                  const EventIcon = item.icon || icon;

                  return (
                    <div key={idx} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      backgroundColor: 'var(--surface-card, #FFFFFF)',
                      border: '1px solid var(--border)'
                    }}>
                      <div style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '6px',
                        backgroundColor: bg,
                        border: `1px solid ${border}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: color,
                        flexShrink: 0,
                        marginTop: '1px'
                      }}>
                        <EventIcon size={14} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '4px' }}>
                          <span style={{
                            fontSize: '9.5px',
                            fontWeight: 700,
                            padding: '1px 6px',
                            borderRadius: '4px',
                            backgroundColor: bg,
                            color: color,
                            border: `1px solid ${border}`
                          }}>
                            {emoji} {badgeLabel}
                          </span>
                          <span style={{ fontSize: '10px', fontWeight: 600, color: 'var(--text-muted)' }}>{item.time}</span>
                        </div>
                        <div style={{ fontSize: '11.5px', color: 'var(--text-main)', marginTop: '3px', fontWeight: 500, lineHeight: '1.3' }}>{item.text}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{ marginTop: '14px', textAlign: 'left' }}>
                <a href="#timeline" onClick={(e) => e.preventDefault()} style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', textDecoration: 'none' }}>
                  View full timeline →
                </a>
              </div>
            </div>

            {/* Right: Recommended Actions & Suggested Properties */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              
              {/* Recommended Next Actions */}
              <div style={{ padding: '14px 14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--text-main)' }}>Recommended Next Actions</span>
                  <a href="#actions" onClick={(e) => e.preventDefault()} style={{ fontSize: '10px', fontWeight: 700, color: '#2563EB', textDecoration: 'none' }}>View all actions →</a>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {/* Primary Hero Action */}
                  <button
                    className="btn btn-primary"
                    onClick={() => alert(`Initiating direct call to ${activeLead.name}...`)}
                    style={{
                      height: '38px',
                      padding: '0 14px',
                      fontSize: '12.5px',
                      fontWeight: 800,
                      gap: '8px',
                      borderRadius: '8px',
                      backgroundColor: '#2563EB',
                      color: '#FFFFFF',
                      boxShadow: '0 4px 14px rgba(37, 99, 235, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '100%',
                      cursor: 'pointer',
                      border: 'none'
                    }}
                  >
                    <Phone size={15} />
                    <span>Primary Action: Call {activeLead.name.split(' ')[0]}</span>
                  </button>

                  {/* Secondary Action Buttons Grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
                    <button
                      className="btn btn-outline"
                      onClick={() => alert(`Generating personalized proposal for ${activeLead.name}...`)}
                      style={{
                        height: '32px',
                        padding: '0 6px',
                        fontSize: '11px',
                        fontWeight: 600,
                        gap: '5px',
                        borderRadius: '6px',
                        backgroundColor: 'var(--surface-card, #FFFFFF)',
                        border: '1px solid var(--border)',
                        color: 'var(--text-main)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                      }}
                    >
                      <FileText size={13} style={{ color: '#2563EB' }} />
                      <span>Proposal</span>
                    </button>

                    <button
                      className="btn btn-outline"
                      onClick={() => alert(`Drafting AI email for ${activeLead.name}...`)}
                      style={{
                        height: '32px',
                        padding: '0 6px',
                        fontSize: '11px',
                        fontWeight: 600,
                        gap: '5px',
                        borderRadius: '6px',
                        backgroundColor: 'var(--surface-card, #FFFFFF)',
                        border: '1px solid var(--border)',
                        color: 'var(--text-main)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                      }}
                    >
                      <Sparkles size={13} style={{ color: '#6366F1' }} />
                      <span>Email</span>
                    </button>

                    <button
                      className="btn btn-outline"
                      onClick={() => alert(`Opening WhatsApp chat with ${activeLead.name}...`)}
                      style={{
                        height: '32px',
                        padding: '0 6px',
                        fontSize: '11px',
                        fontWeight: 600,
                        gap: '5px',
                        borderRadius: '6px',
                        backgroundColor: 'var(--surface-card, #FFFFFF)',
                        border: '1px solid var(--border)',
                        color: 'var(--text-main)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                      }}
                    >
                      <MessageSquare size={13} style={{ color: '#10B981' }} />
                      <span>WhatsApp</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Suggested Properties */}
              <div style={{ padding: '14px 14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--text-main)' }}>Suggested Properties</span>
                  <a href="#properties" onClick={(e) => e.preventDefault()} style={{ fontSize: '10px', fontWeight: 700, color: '#2563EB', textDecoration: 'none' }}>View all properties →</a>
                </div>
                <div className="leads-properties-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                  {activeLead.suggestedProperties?.map((prop) => (
                    <div key={prop.id} style={{ borderRadius: '6px', overflow: 'hidden', backgroundColor: 'var(--surface-card)', border: '1px solid var(--border)' }}>
                      <div style={{ position: 'relative', height: '64px' }}>
                        <img src={prop.image} alt={prop.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <span style={{ position: 'absolute', top: '4px', left: '4px', fontSize: '8px', fontWeight: 800, padding: '1px 4px', borderRadius: '3px', backgroundColor: '#10B981', color: '#FFFFFF' }}>
                          {prop.match}
                        </span>
                      </div>
                      <div style={{ padding: '6px 6px' }}>
                        <div style={{ fontSize: '10px', fontWeight: 800, color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{prop.name}</div>
                        <div style={{ fontSize: '8.5px', color: 'var(--text-muted)' }}>📍 {prop.location}</div>
                        <div style={{ fontSize: '10px', fontWeight: 900, color: '#2563EB', marginTop: '2px' }}>{prop.price}</div>
                        <div style={{ fontSize: '8px', color: 'var(--text-subtle)', marginTop: '1px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{prop.specs}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
