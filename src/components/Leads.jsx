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
        { time: 'Today, 9:15 AM', text: 'Viewed penthouse brochure 4 times', icon: Eye, color: '#3B82F6' },
        { time: 'Yesterday, 6:40 PM', text: 'Opened WhatsApp • Responded in 3 mins', icon: MessageSquare, color: '#10B981' },
        { time: 'Yesterday, 11:20 AM', text: 'Visited property page Sky Villa Penthouse', icon: Building, color: '#8B5CF6' },
        { time: '3 days ago', text: 'Agent called • Duration: 12 mins', icon: Phone, color: '#F59E0B' },
        { time: '5 days ago', text: 'Proposal sent • Opened 2 times', icon: FileText, color: '#6366F1' }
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
        { time: 'Today, 10:30 AM', text: 'Requested private tour on Saturday', icon: Calendar, color: '#10B981' },
        { time: 'Yesterday, 2:15 PM', text: 'Downloaded floorplan PDF', icon: FileText, color: '#3B82F6' }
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

  const leadRoster = viewType === 'nurture'
    ? fullLeadRoster.filter(l => l.category === 'nurture' || l.id === 'lead-1' || l.id === 'lead-2' || l.id === 'lead-4' || l.tagType === 'purple')
    : viewType === 'lost'
    ? fullLeadRoster.filter(l => l.category === 'lost' || l.id === 'lead-3' || l.aiScore < 85)
    : fullLeadRoster;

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
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 'var(--space-4)',
        paddingBottom: 'var(--space-2)'
      }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em', margin: 0 }}>
            {pageTitle}
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0, marginTop: '2px' }}>
            {pageSubtitle}
          </p>
        </div>

        {/* Search Bar & Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          {/* Global Search Bar */}
          <div style={{ position: 'relative', width: '320px' }}>
            <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search leads by name, location, budget..."
              style={{
                width: '100%',
                height: '38px',
                paddingLeft: '34px',
                paddingRight: '42px',
                fontSize: '12px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--surface-card)',
                color: 'var(--text-main)',
                outline: 'none'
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
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 'var(--space-3)' }}>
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

      {/* 3. AI Insights Marquee Banner */}
      {showInsightsBanner && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 16px',
          borderRadius: 'var(--radius-md)',
          backgroundColor: '#EFF6FF',
          border: '1px solid #BFDBFE',
          fontSize: '12px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: '#2563EB' }}>
              <Sparkles size={15} />
              <span>AI Insights</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#1E293B' }}>
              <span style={{ color: '#10B981', fontWeight: 700 }}>✓</span>
              <span><strong>3 buyers</strong> likely to convert today.</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#1E293B' }}>
              <span style={{ color: '#F59E0B', fontWeight: 700 }}>●</span>
              <span><strong>2 buyers</strong> have become inactive.</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#1E293B' }}>
              <span>👁️ <strong>Rohan</strong> has viewed the penthouse 4 times.</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#1E293B' }}>
              <span style={{ color: '#10B981', fontWeight: 700 }}>✓</span>
              <span><strong>Sophia</strong> opened proposal twice.</span>
            </div>
          </div>
          <button
            onClick={() => setShowInsightsBanner(false)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748B', display: 'flex', alignItems: 'center' }}
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* 4. Filter & Toolbar Control Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        {/* Filter Pill Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {['AI Score ⌄', 'Budget ⌄', 'Location ⌄', 'Stage ⌄', 'Last Contact ⌄', 'Agent ⌄'].map((filterLabel, idx) => (
            <button
              key={idx}
              className="btn btn-outline"
              style={{ height: '32px', padding: '0 10px', fontSize: '11px', borderRadius: '6px', backgroundColor: 'var(--surface-card)', color: 'var(--text-main)', borderColor: 'var(--border)' }}
            >
              {filterLabel}
            </button>
          ))}
          <button className="btn btn-outline" style={{ height: '32px', padding: '0 10px', fontSize: '11px', gap: '5px', borderRadius: '6px' }}>
            <Filter size={12} />
            <span>More Filters</span>
          </button>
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
      <div style={{ display: 'grid', gridTemplateColumns: '440px 1fr', gap: 'var(--space-4)', alignItems: 'start' }}>
        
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
                  border: isSelected ? '1px solid #BFDBFE' : '1px solid var(--border)',
                  boxShadow: isSelected ? '0 8px 24px rgba(37, 99, 235, 0.12)' : 'var(--shadow)',
                  transform: isSelected ? 'scale(1.01)' : 'scale(1)',
                  cursor: 'pointer',
                  transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                  position: 'relative',
                  zIndex: isSelected ? 5 : 1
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
                    {/* AI Score Badge */}
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: '14px', fontWeight: 900, color: lead.aiScore >= 90 ? '#10B981' : '#2563EB' }}>
                        {lead.aiScore}%
                      </span>
                      <div style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>AI Score {lead.aiRating}</div>
                    </div>

                    <div style={{ fontSize: '10px', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '3px' }}>
                      {lead.lastContactType === 'phone' ? <Phone size={10} /> : <MessageSquare size={10} />}
                      <span>{lead.lastContact}</span>
                    </div>

                    {/* Recommended Action Button */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}>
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

        {/* Right Column: Selected Lead Detail Overview Panel */}
        <div style={{
          padding: '20px 20px',
          borderRadius: 'var(--radius-md)',
          backgroundColor: 'var(--surface-card)',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow)',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          {/* Header Row */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', paddingBottom: '14px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <img
                src={activeLead.avatar}
                alt={activeLead.name}
                style={{ width: '54px', height: '54px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--accent)' }}
              />
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <h2 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>{activeLead.name}</h2>
                  {activeLead.tag && (
                    <span style={{ fontSize: '11px', fontWeight: 700, padding: '2px 8px', borderRadius: '10px', backgroundColor: '#F3E8FF', color: '#8B5CF6' }}>
                      {activeLead.tag}
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                  {activeLead.title} • 📍 {activeLead.location}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-subtle)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span>📞 {activeLead.phone}</span>
                  <span>✉️ {activeLead.email}</span>
                </div>
              </div>
            </div>

            {/* AI Score Badge Top Right */}
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '22px', fontWeight: 900, color: '#10B981' }}>{activeLead.aiScore}%</div>
              <div style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-muted)' }}>AI Score {activeLead.aiRating}</div>
            </div>
          </div>

          {/* Key Metrics Grid (5 KPI Cards) */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '10px' }}>
            <div style={{ padding: '10px 12px', borderRadius: '8px', backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '10px', fontWeight: 600, color: 'var(--text-muted)' }}>Budget</div>
              <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--text-main)', marginTop: '2px' }}>{activeLead.budget}</div>
            </div>
            <div style={{ padding: '10px 12px', borderRadius: '8px', backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '10px', fontWeight: 600, color: 'var(--text-muted)' }}>Buying Intent</div>
              <div style={{ fontSize: '13px', fontWeight: 800, color: '#10B981', marginTop: '2px' }}>{activeLead.intent}</div>
            </div>
            <div style={{ padding: '10px 12px', borderRadius: '8px', backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '10px', fontWeight: 600, color: 'var(--text-muted)' }}>Timeline</div>
              <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--text-main)', marginTop: '2px' }}>{activeLead.timelineDays}</div>
            </div>
            <div style={{ padding: '10px 12px', borderRadius: '8px', backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '10px', fontWeight: 600, color: 'var(--text-muted)' }}>Probability</div>
              <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--text-main)', marginTop: '2px' }}>{activeLead.probability}</div>
            </div>
            <div style={{ padding: '10px 12px', borderRadius: '8px', backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE' }}>
              <div style={{ fontSize: '10px', fontWeight: 600, color: '#2563EB' }}>Stage</div>
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#1D4ED8', marginTop: '2px' }}>{activeLead.stage}</div>
            </div>
          </div>

          {/* Sub-split Section: AI Timeline & Actions & Suggested Properties */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', paddingTop: '6px' }}>
            
            {/* Left: AI Timeline */}
            <div style={{ padding: '14px 14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--text-main)' }}>AI Timeline</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {activeLead.timeline?.map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: `${item.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: item.color, flexShrink: 0, marginTop: '2px' }}>
                        <ItemIcon size={12} />
                      </div>
                      <div>
                        <div style={{ fontSize: '10px', fontWeight: 600, color: 'var(--text-muted)' }}>{item.time}</div>
                        <div style={{ fontSize: '11.5px', color: 'var(--text-main)', marginTop: '1px' }}>{item.text}</div>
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
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                  <button className="btn btn-primary" style={{ height: '32px', padding: '0 8px', fontSize: '11px', gap: '5px', borderRadius: '6px', backgroundColor: '#2563EB' }}>
                    <Phone size={12} />
                    <span>Call {activeLead.name.split(' ')[0]}</span>
                  </button>
                  <button className="btn btn-outline" style={{ height: '32px', padding: '0 8px', fontSize: '11px', gap: '5px', borderRadius: '6px' }}>
                    <FileText size={12} />
                    <span>Send Proposal</span>
                  </button>
                  <button className="btn btn-outline" style={{ height: '32px', padding: '0 8px', fontSize: '11px', gap: '5px', borderRadius: '6px' }}>
                    <Calendar size={12} />
                    <span>Schedule Tour</span>
                  </button>
                  <button className="btn btn-outline" style={{ height: '32px', padding: '0 8px', fontSize: '11px', gap: '5px', borderRadius: '6px' }}>
                    <Bot size={12} />
                    <span>Generate AI Email</span>
                  </button>
                  <button className="btn btn-outline" style={{ height: '32px', padding: '0 8px', fontSize: '11px', gap: '5px', borderRadius: '6px', gridColumn: 'span 2' }}>
                    <MessageSquare size={12} />
                    <span>Send WhatsApp</span>
                  </button>
                </div>
              </div>

              {/* Suggested Properties */}
              <div style={{ padding: '14px 14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--text-main)' }}>Suggested Properties</span>
                  <a href="#properties" onClick={(e) => e.preventDefault()} style={{ fontSize: '10px', fontWeight: 700, color: '#2563EB', textDecoration: 'none' }}>View all properties →</a>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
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

      {/* 6. Floating AI Copilot Button (Bottom Right) */}
      <button
        onClick={() => onOpenQuickActions && onOpenQuickActions()}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          height: '44px',
          padding: '0 18px',
          borderRadius: '9999px',
          background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
          color: '#FFFFFF',
          fontSize: '13px',
          fontWeight: 800,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          border: 'none',
          boxShadow: '0 8px 25px rgba(37, 99, 235, 0.45)',
          cursor: 'pointer',
          zIndex: 100
        }}
      >
        <Sparkles size={16} className="pulse-ai" />
        <span>AI Copilot</span>
        <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#EF4444', border: '1px solid #FFFFFF' }} />
      </button>

    </div>
  );
}
