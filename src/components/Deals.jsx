import React, { useState } from 'react';
import {
  Plus,
  Clock,
  DollarSign,
  ChevronRight,
  Filter,
  AlertTriangle,
  Users,
  Flame,
  Award,
  TrendingUp,
  Sparkles,
  ChevronDown,
  LayoutGrid,
  List,
  Table,
  MapPin,
  Briefcase,
  Zap,
  Building,
  SearchX
} from 'lucide-react';
import { SparklineChart } from './SparklineChart';

export function Deals({ stages, leads, onSelectLead, onOpenQuickActions }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedPipeline, setSelectedPipeline] = useState('Luxury Sales Pipeline');
  const [viewMode, setViewMode] = useState('list'); // 'kanban' | 'list' | 'table'

  // 4 Top KPI Cards Data (Dominant Metric Hierarchy)
  const kpiCards = [
    {
      id: 'kpi-1',
      title: 'Active Deals',
      primaryNumber: '28',
      secondaryValue: '$54.5M Pipeline',
      change: '↑ 18% vs last month',
      icon: Users,
      iconBg: '#EFF6FF',
      iconColor: '#2563EB',
      sparklineData: [20, 24, 28, 32, 36, 42, 54.5],
      sparklineColor: '#2563EB'
    },
    {
      id: 'kpi-3',
      title: 'Stage SLA At Risk',
      primaryNumber: '5',
      secondaryValue: '$8.2M At Risk',
      change: '↑ 12% vs last month',
      icon: Award,
      iconBg: '#FEF2F2',
      iconColor: '#EF4444',
      sparklineData: [4, 5, 4, 6, 5, 7, 8.2],
      sparklineColor: '#EF4444'
    },
    {
      id: 'kpi-4',
      title: 'Avg. Sales Cycle',
      primaryNumber: '42d',
      secondaryValue: 'Benchmark 24d',
      change: '↓ 8% vs last month',
      icon: Clock,
      iconBg: '#FEF3C7',
      iconColor: '#F59E0B',
      sparklineData: [50, 48, 46, 45, 44, 43, 42],
      sparklineColor: '#F59E0B'
    },
    {
      id: 'kpi-5',
      title: 'Won This Quarter',
      primaryNumber: '$9.8M',
      secondaryValue: 'Target Exceeded',
      change: '↑ 22% vs last quarter',
      icon: Briefcase,
      iconBg: '#ECFDF5',
      iconColor: '#10B981',
      sparklineData: [4.2, 5.5, 6.8, 7.2, 8.4, 9.0, 9.8],
      sparklineColor: '#10B981'
    }
  ];

  // 5 Kanban Columns Data with Tinted Stage Themes & Subtle Blending
  const kanbanColumns = [
    {
      id: 'new_lead',
      name: 'New Lead',
      count: 2,
      totalDeals: '4 Deals',
      totalValue: '$12.5M',
      headerBg: '#EFF6FF',
      headerBorder: '#BFDBFE',
      accentColor: '#2563EB',
      badgeBg: '#DBEAFE',
      cards: [
        {
          id: 'deal-1',
          sourceTag: 'INSTAGRAM AD CAMPAIGN',
          fitScore: '82%',
          name: 'Rohan Verma',
          budget: '$3.0M - $4.0M (₹28 Cr)',
          location: 'Beverly Hills, CA',
          lastContact: 'Contact: 1 day ago',
          nextAction: 'Confirm Thurs 11 AM Site Visit'
        },
        {
          id: 'deal-2',
          sourceTag: 'LINKEDIN OUTREACH',
          fitScore: '74%',
          name: 'Karan Malhotra',
          budget: '$2.5M - $3.2M (₹20 Cr)',
          location: 'Dubai Marina, UAE',
          lastContact: 'Contact: 2 days ago',
          nextAction: 'Send Welcome Brochure'
        }
      ]
    },
    {
      id: 'contacted',
      name: 'Contacted',
      count: 2,
      totalDeals: '3 Deals',
      totalValue: '$18.2M',
      headerBg: '#F0F9FF',
      headerBorder: '#BAE6FD',
      accentColor: '#0284C7',
      badgeBg: '#E0F2FE',
      cards: [
        {
          id: 'deal-3',
          sourceTag: 'PRIVATE REFERRAL',
          fitScore: '84%',
          name: 'Aarav Mehta',
          budget: '$4.5M - $6.0M (₹38 Cr)',
          location: 'Malibu, CA',
          lastContact: 'Contact: 12 mins ago',
          nextAction: 'Send 3D Tour for Sky Penthouse 12A'
        },
        {
          id: 'deal-4',
          sourceTag: 'WEB FORM ENQUIRY',
          fitScore: '76%',
          name: 'Neha Kapoor',
          budget: '$2.2M - $3.0M (₹18 Cr)',
          location: 'Miami, FL',
          lastContact: 'Contact: 5 hours ago',
          nextAction: 'Schedule Site Visit'
        }
      ]
    },
    {
      id: 'site_visit',
      name: 'Site Visit',
      count: 1,
      totalDeals: '2 Deals',
      totalValue: '$11.4M',
      headerBg: '#F5F3FF',
      headerBorder: '#DDD6FE',
      accentColor: '#7C3AED',
      badgeBg: '#EDE9FE',
      cards: [
        {
          id: 'deal-5',
          sourceTag: 'VIP REFERRAL',
          fitScore: '90%',
          name: 'Sophia Laurent',
          budget: '$3.5M - $5.0M (₹30 Cr)',
          location: 'Miami, FL',
          lastContact: 'Contact: 4 hours ago',
          nextAction: 'Confirm Private Penthouse Walkthrough'
        }
      ]
    },
    {
      id: 'negotiation',
      name: 'In Negotiation',
      count: 2,
      totalDeals: '2 Deals',
      totalValue: '$14.0M',
      headerBg: '#FFFBEB',
      headerBorder: '#FDE68A',
      accentColor: '#D97706',
      badgeBg: '#FEF3C7',
      cards: [
        {
          id: 'deal-6',
          sourceTag: 'DIRECT WEB INQUIRY',
          fitScore: '88%',
          name: 'Priya Sharma',
          budget: '$8.0M - $10.0M (₹65 Cr)',
          location: 'Beverly Hills, CA',
          lastContact: 'Contact: 2 hours ago',
          nextAction: 'Draft Counter-Offer NCC document'
        },
        {
          id: 'deal-9',
          sourceTag: 'EXISTING NETWORK',
          fitScore: '79%',
          name: 'Vikram Singh',
          budget: '$6.0M - $7.5M (₹55 Cr)',
          location: 'New York, USA',
          lastContact: 'Contact: 6 hours ago',
          nextAction: 'Review Term Sheet Amendments'
        }
      ]
    },
    {
      id: 'closed',
      name: 'Closed',
      count: 2,
      totalDeals: '3 Deals',
      totalValue: '$9.8M',
      headerBg: '#ECFDF5',
      headerBorder: '#A7F3D0',
      accentColor: '#059669',
      badgeBg: '#D1FAE5',
      cards: [
        {
          id: 'deal-7',
          sourceTag: 'VIP EVENT',
          fitScore: '91%',
          name: 'Ananya Singhania',
          budget: '$6.5M - $7.5M (₹55 Cr)',
          location: 'Dubai Hills, UAE',
          lastContact: 'Contact: 3 hours ago',
          nextAction: 'Finalize Escrow Instructions'
        },
        {
          id: 'deal-8',
          sourceTag: 'EXCLUSIVE PARTNER',
          fitScore: '86%',
          name: 'Kabir Malhotra',
          budget: '$3.3M - $4.2M (₹29 Cr)',
          location: 'Los Angeles, CA',
          lastContact: 'Contact: 1 day ago',
          nextAction: 'Prepare Closing Documents'
        }
      ]
    }
  ];

  // Helper for color-coded Fit score pills (Excellent 90%+, Good 80%+, Medium <80%)
  const getFitPill = (scoreStr) => {
    const val = parseInt(scoreStr) || 80;
    if (val >= 88) {
      return { label: 'Excellent', val: `${val}%`, bg: '#DCFCE7', color: '#15803D', border: '#86EFAC' };
    } else if (val >= 80) {
      return { label: 'Good', val: `${val}%`, bg: '#EFF6FF', color: '#1D4ED8', border: '#BFDBFE' };
    } else {
      return { label: 'Medium', val: `${val}%`, bg: '#FEF3C7', color: '#B45309', border: '#FDE68A' };
    }
  };

  // Helper for expressive stage badges with semantic colors
  const getStageBadge = (stageStr = '') => {
    const lower = stageStr.toLowerCase();
    if (lower.includes('new')) {
      return { bg: '#EFF6FF', color: '#2563EB', dot: '#2563EB', border: '#BFDBFE' };
    } else if (lower.includes('contact')) {
      return { bg: '#F5F3FF', color: '#7C3AED', dot: '#7C3AED', border: '#DDD6FE' };
    } else if (lower.includes('visit') || lower.includes('tour')) {
      return { bg: '#FFF7ED', color: '#EA580C', dot: '#EA580C', border: '#FFEDD5' };
    } else if (lower.includes('negotiat')) {
      return { bg: '#FFFBEB', color: '#D97706', dot: '#D97706', border: '#FDE68A' };
    } else if (lower.includes('lost')) {
      return { bg: '#FEF2F2', color: '#DC2626', dot: '#DC2626', border: '#FECACA' };
    } else {
      // Closed / Won
      return { bg: '#ECFDF5', color: '#059669', dot: '#059669', border: '#A7F3D0' };
    }
  };

  // Helper for channel source badges with light professional backgrounds
  const getSourceBadge = (tagStr = '') => {
    const upper = tagStr.toUpperCase();
    if (upper.includes('INSTAGRAM')) {
      return { bg: '#FDF2F8', color: '#DB2777', border: '#FBCFE8' };
    } else if (upper.includes('LINKEDIN')) {
      return { bg: '#EFF6FF', color: '#2563EB', border: '#BFDBFE' };
    } else if (upper.includes('REFERRAL') || upper.includes('VIP')) {
      return { bg: '#F5F3FF', color: '#7C3AED', border: '#DDD6FE' };
    } else if (upper.includes('WEB') || upper.includes('INQUIRY') || upper.includes('FORM')) {
      return { bg: '#F0FDFA', color: '#0D9488', border: '#99F6E4' };
    } else {
      return { bg: '#ECFDF5', color: '#059669', border: '#A7F3D0' };
    }
  };

  // Filtered Deals list based on Quick Filter selection
  const allDeals = kanbanColumns.flatMap(col => col.cards.map(card => ({ ...card, stage: col.name, stageColor: col.accentColor, stageBg: col.headerBg })));
  const filteredDeals = allDeals.filter(deal => {
    if (activeFilter === 'high_value') return deal.budget.includes('$5M') || deal.budget.includes('$8M') || deal.budget.includes('$6M') || deal.budget.includes('$10M');
    if (activeFilter === 'sla_risk') return deal.lastContact.includes('28 hours') || deal.lastContact.includes('2 days');
    return true;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)', width: '100%' }}>
      
      {/* 1. Screen Header */}
      <div className="deals-header-banner" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-4)' }}>
        <div>
          <h1 style={{ fontSize: 'clamp(18px, 4vw, 22px)', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em', margin: 0 }}>
            Sales Pipeline Velocity
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>
            Track deals from initial prospect to contract closing. Total Active Value: <strong style={{ color: '#2563EB' }}>$54.5M</strong>
          </p>
        </div>
      </div>

      {/* 2. Top Summary KPI Cards Row (4 Dominant Metric Cards) */}
      <div className="deals-kpi-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '12px', width: '100%' }}>
        {kpiCards.map((kpi) => {
          const IconComponent = kpi.icon;
          return (
            <div
              key={kpi.id}
              style={{
                padding: '12px 14px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--surface-card)',
                border: '1px solid var(--border)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                minWidth: 0
              }}
            >
              {/* Top Row: Icon + Dominant Metric Number */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '8px',
                  backgroundColor: kpi.iconBg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: kpi.iconColor,
                  flexShrink: 0
                }}>
                  <IconComponent size={15} />
                </div>
                <div style={{ fontSize: '24px', fontWeight: 900, color: 'var(--text-main)', letterSpacing: '-0.02em', lineHeight: '1' }}>
                  {kpi.primaryNumber}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', lineHeight: '1.2', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{kpi.title}</div>
                <div style={{ fontSize: '12.5px', fontWeight: 800, color: 'var(--text-main)', marginTop: '2px', lineHeight: '1.2', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {kpi.secondaryValue}
                </div>
              </div>

              {/* Bottom Sparkline & Trend Row */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '10px', paddingTop: '6px', borderTop: '1px dashed var(--border-light)', gap: '4px' }}>
                <span style={{ fontSize: '9.5px', fontWeight: 700, color: kpi.id === 'kpi-4' ? '#D97706' : '#10B981', lineHeight: '1', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {kpi.change}
                </span>
                <div style={{ width: '56px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', flexShrink: 0 }}>
                  <SparklineChart data={kpi.sparklineData} color={kpi.sparklineColor} width={56} height={18} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Enclosed Filter & Pipeline Selection Toolbar Container (Sticky) */}
      <div className="deals-filter-toolbar" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
        padding: '10px 16px',
        borderRadius: 'var(--radius-lg)',
        backgroundColor: 'var(--surface-card, #FFFFFF)',
        border: '1px solid var(--border)',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
        width: '100%',
        boxSizing: 'border-box',
        position: 'sticky',
        top: 'calc(var(--topbar-height, 60px) + 12px)',
        zIndex: 20
      }}>
        {/* Quick Filter Pill Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'nowrap', overflowX: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11.5px', fontWeight: 600, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
            <Filter size={13} />
            <span>Quick Filters:</span>
          </div>

          <button
            onClick={() => setActiveFilter('all')}
            style={{
              height: '28px',
              padding: '0 12px',
              fontSize: '11px',
              fontWeight: 700,
              borderRadius: '9999px',
              backgroundColor: activeFilter === 'all' ? '#2563EB' : 'transparent',
              color: activeFilter === 'all' ? '#FFFFFF' : 'var(--text-muted)',
              border: activeFilter === 'all' ? 'none' : '1px solid var(--border)',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              boxShadow: activeFilter === 'all' ? '0 2px 8px rgba(37, 99, 235, 0.3)' : 'none'
            }}
          >
            All Active Deals ({allDeals.length})
          </button>

          <button
            onClick={() => setActiveFilter('high_value')}
            style={{
              height: '28px',
              padding: '0 12px',
              fontSize: '11px',
              fontWeight: 600,
              borderRadius: '9999px',
              backgroundColor: activeFilter === 'high_value' ? '#2563EB' : 'transparent',
              color: activeFilter === 'high_value' ? '#FFFFFF' : 'var(--text-muted)',
              border: activeFilter === 'high_value' ? 'none' : '1px solid var(--border)',
              cursor: 'pointer',
              whiteSpace: 'nowrap'
            }}
          >
            High Value ($5M+)
          </button>

          <button
            onClick={() => setActiveFilter('sla_risk')}
            style={{
              height: '28px',
              padding: '0 12px',
              fontSize: '11px',
              fontWeight: 600,
              borderRadius: '9999px',
              backgroundColor: activeFilter === 'sla_risk' ? '#2563EB' : 'transparent',
              color: activeFilter === 'sla_risk' ? '#FFFFFF' : 'var(--text-muted)',
              border: activeFilter === 'sla_risk' ? 'none' : '1px solid var(--border)',
              cursor: 'pointer',
              whiteSpace: 'nowrap'
            }}
          >
            Stage SLA (&gt;24h)
          </button>
        </div>

        {/* Right Selector & View Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11.5px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
            <span>Pipeline:</span>
            <select
              value={selectedPipeline}
              onChange={(e) => setSelectedPipeline(e.target.value)}
              style={{
                height: '28px',
                padding: '0 8px',
                fontSize: '11.5px',
                fontWeight: 600,
                borderRadius: '6px',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--text-main)',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="Luxury Sales Pipeline">Luxury Sales Pipeline</option>
              <option value="Commercial Deals">Commercial Deals</option>
              <option value="Rental Portfolio">Rental Portfolio</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '6px', padding: '2px' }}>
            <button onClick={() => setViewMode('kanban')} style={{ width: '26px', height: '26px', borderRadius: '4px', border: 'none', backgroundColor: viewMode === 'kanban' ? '#EFF6FF' : 'transparent', color: viewMode === 'kanban' ? '#2563EB' : 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <LayoutGrid size={14} />
            </button>
            <button onClick={() => setViewMode('list')} style={{ width: '26px', height: '26px', borderRadius: '4px', border: 'none', backgroundColor: viewMode === 'list' ? '#EFF6FF' : 'transparent', color: viewMode === 'list' ? '#2563EB' : 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <List size={14} />
            </button>
            <button onClick={() => setViewMode('table')} style={{ width: '26px', height: '26px', borderRadius: '4px', border: 'none', backgroundColor: viewMode === 'table' ? '#EFF6FF' : 'transparent', color: viewMode === 'table' ? '#2563EB' : 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <Table size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* 4. CONDITIONAL VIEW RENDERING */}

      {/* EMPTY STATE COMPONENT */}
      {filteredDeals.length === 0 && (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px 20px',
          backgroundColor: 'var(--surface-card)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border)',
          textAlign: 'center',
          width: '100%',
          boxSizing: 'border-box'
        }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: '#EFF6FF',
            border: '1px solid #BFDBFE',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#2563EB',
            marginBottom: '16px',
            boxShadow: '0 8px 24px rgba(37, 99, 235, 0.15)'
          }}>
            <SearchX size={32} />
          </div>
          <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 6px 0' }}>
            No deals match this filter
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', maxWidth: '400px', margin: '0 0 20px 0', lineHeight: 1.5 }}>
            No active pipeline opportunities match your selected filter criteria. Try resetting your filter or switching pipelines.
          </p>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={() => setActiveFilter('all')}
              className="btn btn-primary"
              style={{
                height: '38px',
                padding: '0 18px',
                fontSize: '13px',
                fontWeight: 700,
                borderRadius: '8px'
              }}
            >
              Reset Filters
            </button>
          </div>
        </div>
      )}

      {/* ─── LIST VIEW (Default) ─── */}
      {viewMode === 'list' && filteredDeals.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0', width: '100%', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', backgroundColor: 'var(--surface-card)', position: 'relative' }}>
          {/* List Header (Sticky) */}
          <div className="deals-list-header" style={{
            display: 'grid',
            gridTemplateColumns: '2.5fr 1.5fr 1.3fr 1.2fr 1.5fr 2.2fr',
            gap: '16px',
            padding: '12px 20px',
            backgroundColor: 'var(--surface-card, #FFFFFF)',
            borderBottom: '1px solid var(--border)',
            fontSize: '11px',
            fontWeight: 700,
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            position: 'sticky',
            top: 'calc(var(--topbar-height, 60px) + 60px)',
            zIndex: 15,
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)'
          }}>
            <span>Deal / Contact</span>
            <span>Stage</span>
            <span>Value</span>
            <span>Fit Score</span>
            <span>Source</span>
            <span>Next Action</span>
          </div>

          {/* List Rows */}
          {filteredDeals.map((deal, idx) => (
            <div
              key={deal.id}
              className="deals-list-row"
              style={{
                display: 'grid',
                gridTemplateColumns: '2.5fr 1.5fr 1.3fr 1.2fr 1.5fr 2.2fr',
                gap: '16px',
                padding: '14px 20px',
                borderBottom: '1px solid var(--border)',
                alignItems: 'center',
                backgroundColor: idx % 2 === 0 ? 'var(--surface-card)' : 'var(--surface)',
                cursor: 'pointer',
                transition: 'all 0.18s cubic-bezier(0.16, 1, 0.3, 1)',
                position: 'relative'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#EFF6FF';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(37, 99, 235, 0.12)';
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.zIndex = '2';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = idx % 2 === 0 ? 'var(--surface-card)' : 'var(--surface)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.zIndex = '1';
              }}
            >
              {/* Deal / Contact */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '50%',
                  background: `linear-gradient(135deg, ${deal.stageColor}22, ${deal.stageColor}44)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '13px', fontWeight: 700, color: deal.stageColor, flexShrink: 0
                }}>
                  {deal.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '13.5px', fontWeight: 800, color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{deal.name}</div>
                  <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: '2px' }}>
                    <MapPin size={11} /> {deal.location}
                  </div>
                </div>
              </div>

              {/* Expressive Stage Badge */}
              <div>
                {(() => {
                  const sBadge = getStageBadge(deal.stage);
                  return (
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: '6px',
                      padding: '4px 12px', borderRadius: '9999px',
                      backgroundColor: sBadge.bg, color: sBadge.color,
                      border: `1px solid ${sBadge.border}`,
                      fontSize: '11.5px', fontWeight: 700
                    }}>
                      <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: sBadge.dot }} />
                      {deal.stage}
                    </span>
                  );
                })()}
              </div>

              {/* Value */}
              <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--text-main)' }}>
                {deal.budget.split('(')[0].trim()}
              </div>

              {/* Fit Score Pill (Label + Score %) */}
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {(() => {
                  const pill = getFitPill(deal.fitScore);
                  return (
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '3px 10px',
                      borderRadius: '9999px',
                      backgroundColor: pill.bg,
                      color: pill.color,
                      border: `1px solid ${pill.border}`,
                      fontSize: '11px',
                      fontWeight: 700,
                      whiteSpace: 'nowrap'
                    }}>
                      <span>{pill.label}</span>
                      <span style={{ fontWeight: 800 }}>{pill.val}</span>
                    </span>
                  );
                })()}
              </div>

              {/* Channel Source Badge with Light Background */}
              <div>
                {(() => {
                  const sBadge = getSourceBadge(deal.sourceTag);
                  return (
                    <span style={{
                      fontSize: '10px', fontWeight: 700,
                      padding: '3px 10px', borderRadius: '6px',
                      backgroundColor: sBadge.bg, color: sBadge.color,
                      border: `1px solid ${sBadge.border}`,
                      textTransform: 'uppercase', letterSpacing: '0.03em',
                      whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'inline-block', maxWidth: '100%'
                    }}>
                      {deal.sourceTag}
                    </span>
                  );
                })()}
              </div>

              {/* Next Action */}
              <div style={{
                fontSize: '11.5px', fontWeight: 700, color: '#1D4ED8',
                display: 'flex', alignItems: 'center', gap: '6px',
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
              }}>
                <Zap size={12} style={{ color: '#F59E0B', flexShrink: 0 }} />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{deal.nextAction}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ─── TABLE VIEW ─── */}
      {viewMode === 'table' && filteredDeals.length > 0 && (
        <div className="deals-table-wrap" style={{ width: '100%', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', backgroundColor: 'var(--surface-card)', position: 'relative' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
            <thead style={{ position: 'sticky', top: 'calc(var(--topbar-height, 60px) + 60px)', zIndex: 15 }}>
              <tr style={{ backgroundColor: 'var(--surface-card, #FFFFFF)', borderBottom: '2px solid var(--border)', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)' }}>
                {['Contact', 'Stage', 'Budget', 'Fit Score', 'Source', 'Location', 'Last Contact', 'Action'].map(h => (
                  <th key={h} style={{ padding: '12px 18px', textAlign: 'left', fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredDeals.map((deal, idx) => (
                <tr
                  key={deal.id}
                  style={{
                    borderBottom: '1px solid var(--border)',
                    backgroundColor: idx % 2 === 0 ? 'var(--surface-card)' : 'var(--surface)',
                    transition: 'all 0.18s cubic-bezier(0.16, 1, 0.3, 1)',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#EFF6FF';
                    e.currentTarget.style.boxShadow = '0 4px 14px rgba(37, 99, 235, 0.12)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = idx % 2 === 0 ? 'var(--surface-card)' : 'var(--surface)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <td style={{ padding: '14px 18px', fontWeight: 800, color: 'var(--text-main)' }}>{deal.name}</td>
                  <td style={{ padding: '14px 18px' }}>
                    {(() => {
                      const sBadge = getStageBadge(deal.stage);
                      return (
                        <span style={{ padding: '3px 10px', borderRadius: '9999px', backgroundColor: sBadge.bg, color: sBadge.color, border: `1px solid ${sBadge.border}`, fontSize: '11px', fontWeight: 700 }}>
                          {deal.stage}
                        </span>
                      );
                    })()}
                  </td>
                  <td style={{ padding: '14px 18px', fontWeight: 700, color: 'var(--text-main)' }}>{deal.budget.split('(')[0].trim()}</td>
                  <td style={{ padding: '14px 18px' }}>
                    {(() => {
                      const pill = getFitPill(deal.fitScore);
                      return (
                        <span style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          padding: '3px 10px',
                          borderRadius: '9999px',
                          backgroundColor: pill.bg,
                          color: pill.color,
                          border: `1px solid ${pill.border}`,
                          fontSize: '11px',
                          fontWeight: 700,
                          whiteSpace: 'nowrap'
                        }}>
                          <span>{pill.label}</span>
                          <span style={{ fontWeight: 800 }}>{pill.val}</span>
                        </span>
                      );
                    })()}
                  </td>
                  <td style={{ padding: '14px 18px' }}>
                    {(() => {
                      const sBadge = getSourceBadge(deal.sourceTag);
                      return (
                        <span style={{
                          fontSize: '10.5px', fontWeight: 700,
                          padding: '3px 10px', borderRadius: '6px',
                          backgroundColor: sBadge.bg, color: sBadge.color,
                          border: `1px solid ${sBadge.border}`,
                          textTransform: 'uppercase'
                        }}>
                          {deal.sourceTag}
                        </span>
                      );
                    })()}
                  </td>
                  <td style={{ padding: '14px 18px', fontSize: '12px', color: 'var(--text-muted)' }}>{deal.location}</td>
                  <td style={{ padding: '14px 18px', fontSize: '12px', color: 'var(--text-muted)' }}>{deal.lastContact}</td>
                  <td style={{ padding: '14px 18px' }}>
                    <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#1D4ED8', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Zap size={12} style={{ color: '#F59E0B' }} /> {deal.nextAction}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ─── KANBAN VIEW ─── */}
      {viewMode === 'kanban' && (
      <div className="deals-kanban-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: '8px', alignItems: 'flex-start', width: '100%' }}>
        {kanbanColumns.map((col) => (
          <div key={col.id} className="deals-kanban-col" style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: 0 }}>
            
            {/* Column Header Card (Tinted Background & Stronger Shadow) */}
            <div style={{
              padding: '8px 10px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: col.headerBg,
              border: `1px solid ${col.headerBorder}`,
              borderTop: `4px solid ${col.accentColor}`,
              boxShadow: '0 4px 16px -2px rgba(0, 0, 0, 0.08), 0 2px 6px rgba(0, 0, 0, 0.04)',
              transition: 'all 0.15s ease',
              minWidth: 0
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '4px' }}>
                <h3 style={{ fontSize: '12.5px', fontWeight: 800, color: '#0F172A', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {col.name}
                </h3>
                <span style={{
                  fontSize: '10px',
                  fontWeight: 800,
                  padding: '1px 6px',
                  borderRadius: '9999px',
                  backgroundColor: col.accentColor,
                  color: '#FFFFFF',
                  flexShrink: 0
                }}>
                  {col.count}
                </span>
              </div>
              <div style={{ fontSize: '10px', fontWeight: 600, color: '#64748B', marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {col.totalDeals} • <strong style={{ color: col.accentColor }}>{col.totalValue}</strong>
              </div>
            </div>

            {/* Deal Cards Container */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {col.cards.map((card) => (
                <div
                  key={card.id}
                  onClick={() => onSelectLead && onSelectLead({ name: card.name })}
                  className="deal-kanban-card"
                  style={{
                    padding: '10px 10px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--surface-card)',
                    border: '1px solid var(--border)',
                    boxShadow: 'var(--shadow)',
                    cursor: 'pointer',
                    minWidth: 0
                  }}
                >
                  {/* Top Tag & Fit Score Badge */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px', gap: '4px' }}>
                    <span style={{ fontSize: '9px', fontWeight: 800, letterSpacing: '0.02em', color: 'var(--text-subtle)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {card.sourceTag}
                    </span>
                    <span style={{ fontSize: '9.5px', fontWeight: 800, padding: '1px 5px', borderRadius: '4px', backgroundColor: '#ECFDF5', color: '#059669', flexShrink: 0 }}>
                      Fit: {card.fitScore}
                    </span>
                  </div>

                  {/* Name */}
                  <h4 style={{ fontSize: '13px', fontWeight: 800, color: '#0F172A', margin: '0 0 2px 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {card.name}
                  </h4>

                  {/* Budget */}
                  <div style={{ fontSize: '11px', fontWeight: 800, color: '#2563EB', marginBottom: '6px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {card.budget}
                  </div>

                  {/* Location & Last Contact */}
                  <div style={{ fontSize: '10.5px', color: '#64748B', display: 'flex', flexDirection: 'column', gap: '2px', marginBottom: '8px' }}>
                    <div style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>📍 {card.location}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '3px', color: '#94A3B8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      <Clock size={10} />
                      <span>{card.lastContact}</span>
                    </div>
                  </div>

                  {/* AI Next Action Box */}
                  <div style={{
                    padding: '6px 8px',
                    borderRadius: '6px',
                    backgroundColor: '#EFF6FF',
                    border: '1px solid #BFDBFE',
                    fontSize: '10px',
                    fontWeight: 700,
                    color: '#1D4ED8',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    overflow: 'hidden'
                  }}>
                    <Zap size={11} style={{ color: '#F59E0B', flexShrink: 0 }} />
                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {card.nextAction}
                    </span>
                  </div>
                </div>
              ))}

              {/* Column Footer + Add Deal Button */}
              <button style={{
                height: '34px',
                borderRadius: 'var(--radius-md)',
                border: '1px dashed var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--text-muted)',
                fontSize: '12px',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}>
                <Plus size={14} />
                <span>Add Deal</span>
              </button>
            </div>

          </div>
        ))}
      </div>
      )}
    </div>
  );
}
