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
  Building
} from 'lucide-react';
import { SparklineChart } from './SparklineChart';

export function Deals({ stages, leads, onSelectLead, onOpenQuickActions }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedPipeline, setSelectedPipeline] = useState('Luxury Sales Pipeline');

  // 5 Top KPI Cards Data matching the reference screenshot
  const kpiCards = [
    {
      id: 'kpi-1',
      title: 'Total Active Deals',
      count: '28',
      value: '$54.5M',
      change: '↑ 18% vs last month',
      changeType: 'up',
      icon: Users,
      iconBg: '#EFF6FF',
      iconColor: '#2563EB',
      sparklineData: [20, 24, 28, 32, 36, 42, 54.5],
      sparklineColor: '#2563EB'
    },
    {
      id: 'kpi-2',
      title: 'High Value ($5M+)',
      count: '8',
      value: '$36.9M',
      change: '↑ 24% vs last month',
      changeType: 'up',
      icon: Flame,
      iconBg: '#FEF2F2',
      iconColor: '#EF4444',
      sparklineData: [15, 18, 22, 28, 30, 34, 36.9],
      sparklineColor: '#EF4444'
    },
    {
      id: 'kpi-3',
      title: 'Stage SLA At Risk',
      count: '5',
      value: '$8.2M',
      change: '↑ 12% vs last month',
      changeType: 'up',
      icon: Award,
      iconBg: '#ECFDF5',
      iconColor: '#10B981',
      sparklineData: [4, 5, 4, 6, 5, 7, 8.2],
      sparklineColor: '#10B981'
    },
    {
      id: 'kpi-4',
      title: 'Avg. Sales Cycle',
      count: '12',
      value: '42 Days',
      change: '↓ 8% vs last month',
      changeType: 'up',
      icon: Clock,
      iconBg: '#FEF3C7',
      iconColor: '#F59E0B',
      sparklineData: [50, 48, 46, 45, 44, 43, 42],
      sparklineColor: '#F59E0B'
    },
    {
      id: 'kpi-5',
      title: 'Won This Quarter',
      count: null,
      value: '$9.8M',
      change: '↑ 22% vs last quarter',
      changeType: 'up',
      icon: Briefcase,
      iconBg: '#F3E8FF',
      iconColor: '#8B5CF6',
      sparklineData: [4.2, 5.5, 6.8, 7.2, 8.4, 9.0, 9.8],
      sparklineColor: '#8B5CF6'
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
      headerBg: '#EEF2FF',
      headerBorder: '#C7D2FE',
      accentColor: '#4F46E5',
      badgeBg: '#E0E7FF',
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
          lastContact: 'Contact: 3 hours ago',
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
      headerBg: '#F3E8FF',
      headerBorder: '#DDD6FE',
      accentColor: '#8B5CF6',
      badgeBg: '#EDE9FE',
      cards: [
        {
          id: 'deal-9',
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
          id: 'deal-5',
          sourceTag: 'DIRECT WEB INQUIRY',
          fitScore: '88%',
          name: 'Priya Sharma',
          budget: '$8.0M - $10.0M (₹65 Cr)',
          location: 'Beverly Hills, CA',
          lastContact: 'Contact: 2 hours ago',
          nextAction: 'Draft Counter-Offer NCC document'
        },
        {
          id: 'deal-6',
          sourceTag: 'EXISTING NETWORK',
          fitScore: '79%',
          name: 'Vikram Singh',
          budget: '$6.0M - $7.5M (₹55 Cr)',
          location: 'New York, USA',
          lastContact: 'Contact: 5 hours ago',
          nextAction: 'Follow up with Investor Deck'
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

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)', width: '100%' }}>
      
      {/* 1. Screen Header with Primary Action Button */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-4)' }}>
        <div>
          <h1 style={{ fontSize: '26px', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em', margin: 0 }}>
            Sales Pipeline Velocity
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>
            Track deals from initial prospect to contract closing. Total Active Value: <strong style={{ color: '#2563EB' }}>$54.5M</strong>
          </p>
        </div>

        {/* Primary Action Button */}
        <button className="btn btn-primary" style={{
          height: '42px',
          padding: '0 20px',
          fontSize: '13px',
          fontWeight: 700,
          borderRadius: 'var(--radius-md)',
          background: 'linear-gradient(135deg, #7C3AED 0%, #6366F1 100%)',
          color: '#FFFFFF',
          border: 'none',
          boxShadow: '0 4px 16px rgba(124, 58, 237, 0.35)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <Plus size={18} />
          <span>Add Luxury Opportunity</span>
          <ChevronDown size={14} style={{ opacity: 0.8 }} />
        </button>
      </div>

      {/* 2. Compact Top Summary KPI Cards Row (5 Cards with Sparklines) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 'var(--space-3)' }}>
        {kpiCards.map((kpi) => {
          const IconComponent = kpi.icon;
          return (
            <div
              key={kpi.id}
              style={{
                padding: '8px 12px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--surface-card)',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                <div style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '6px',
                  backgroundColor: kpi.iconBg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: kpi.iconColor
                }}>
                  <IconComponent size={14} />
                </div>
                {kpi.count && (
                  <span style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-main)', lineHeight: '1' }}>
                    {kpi.count}
                  </span>
                )}
              </div>

              <div>
                <div style={{ fontSize: '10.5px', fontWeight: 600, color: 'var(--text-muted)', lineHeight: '1.2' }}>{kpi.title}</div>
                <div style={{ fontSize: '17px', fontWeight: 900, color: 'var(--text-main)', marginTop: '2px', letterSpacing: '-0.01em', lineHeight: '1.2' }}>
                  {kpi.value}
                </div>
              </div>

              {/* Bottom Sparkline & Trend Row */}
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: '6px', paddingTop: '5px', borderTop: '1px dashed var(--border-light)' }}>
                <span style={{ fontSize: '9.5px', fontWeight: 700, color: '#10B981', lineHeight: '1' }}>
                  {kpi.change}
                </span>
                <div style={{ width: '50px', height: '16px' }}>
                  <SparklineChart data={kpi.sparklineData} color={kpi.sparklineColor} height={16} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Filter & Pipeline Selection Toolbar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 'var(--space-3)',
        padding: '10px 14px',
        borderRadius: 'var(--radius-md)',
        backgroundColor: 'var(--surface-card)',
        border: '1px solid var(--border)'
      }}>
        {/* Quick Filter Pill Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>
            <Filter size={14} />
            <span>Quick Filters:</span>
          </div>

          <button
            onClick={() => setActiveFilter('all')}
            style={{
              height: '32px',
              padding: '0 14px',
              fontSize: '11px',
              fontWeight: 700,
              borderRadius: '9999px',
              backgroundColor: activeFilter === 'all' ? '#2563EB' : 'transparent',
              color: activeFilter === 'all' ? '#FFFFFF' : 'var(--text-muted)',
              border: activeFilter === 'all' ? 'none' : '1px solid var(--border)',
              cursor: 'pointer',
              boxShadow: activeFilter === 'all' ? '0 2px 8px rgba(37, 99, 235, 0.3)' : 'none'
            }}
          >
            All Active Deals
          </button>

          <button
            onClick={() => setActiveFilter('high_value')}
            style={{
              height: '32px',
              padding: '0 14px',
              fontSize: '11px',
              fontWeight: 600,
              borderRadius: '9999px',
              backgroundColor: activeFilter === 'high_value' ? '#2563EB' : 'transparent',
              color: activeFilter === 'high_value' ? '#FFFFFF' : 'var(--text-muted)',
              border: activeFilter === 'high_value' ? 'none' : '1px solid var(--border)',
              cursor: 'pointer'
            }}
          >
            High Value ($5M+)
          </button>

          <button
            onClick={() => setActiveFilter('sla_risk')}
            style={{
              height: '32px',
              padding: '0 14px',
              fontSize: '11px',
              fontWeight: 600,
              borderRadius: '9999px',
              backgroundColor: activeFilter === 'sla_risk' ? '#2563EB' : 'transparent',
              color: activeFilter === 'sla_risk' ? '#FFFFFF' : 'var(--text-muted)',
              border: activeFilter === 'sla_risk' ? 'none' : '1px solid var(--border)',
              cursor: 'pointer'
            }}
          >
            Stage SLA (&gt;24h)
          </button>
        </div>

        {/* Right Selector & View Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-muted)' }}>
            <span>Pipeline:</span>
            <select
              value={selectedPipeline}
              onChange={(e) => setSelectedPipeline(e.target.value)}
              style={{
                height: '32px',
                padding: '0 10px',
                fontSize: '12px',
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
            <button style={{ width: '28px', height: '28px', borderRadius: '4px', border: 'none', backgroundColor: '#EFF6FF', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <LayoutGrid size={15} />
            </button>
            <button style={{ width: '28px', height: '28px', borderRadius: '4px', border: 'none', backgroundColor: 'transparent', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <List size={15} />
            </button>
            <button style={{ width: '28px', height: '28px', borderRadius: '4px', border: 'none', backgroundColor: 'transparent', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <Table size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* 4. Kanban Stages Grid (5 Blended Tinted Columns) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px', alignItems: 'flex-start' }}>
        {kanbanColumns.map((col) => (
          <div key={col.id} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            
            {/* Column Header Card (Tinted Background & Stronger Shadow) */}
            <div style={{
              padding: '10px 12px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: col.headerBg,
              border: `1px solid ${col.headerBorder}`,
              borderTop: `4px solid ${col.accentColor}`,
              boxShadow: '0 4px 16px -2px rgba(0, 0, 0, 0.08), 0 2px 6px rgba(0, 0, 0, 0.04)',
              transition: 'all 0.15s ease'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                  {col.name}
                </h3>
                <span style={{
                  fontSize: '10px',
                  fontWeight: 800,
                  padding: '2px 7px',
                  borderRadius: '9999px',
                  backgroundColor: col.accentColor,
                  color: '#FFFFFF'
                }}>
                  {col.count}
                </span>
              </div>
              <div style={{ fontSize: '10.5px', fontWeight: 600, color: '#64748B', marginTop: '3px' }}>
                {col.totalDeals} • <strong style={{ color: col.accentColor }}>{col.totalValue}</strong>
              </div>
            </div>

            {/* Deal Cards Container */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {col.cards.map((card) => (
                <div
                  key={card.id}
                  onClick={() => onSelectLead && onSelectLead({ name: card.name })}
                  className="deal-kanban-card"
                >
                  {/* Top Tag & Fit Score Badge */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '9.5px', fontWeight: 800, letterSpacing: '0.04em', color: 'var(--text-subtle)' }}>
                      {card.sourceTag}
                    </span>
                    <span style={{ fontSize: '10px', fontWeight: 800, padding: '1px 6px', borderRadius: '4px', backgroundColor: '#ECFDF5', color: '#059669' }}>
                      Fit: {card.fitScore}
                    </span>
                  </div>

                  {/* Name */}
                  <h4 style={{ fontSize: '14px', fontWeight: 800, color: '#0F172A', margin: '0 0 2px 0' }}>
                    {card.name}
                  </h4>

                  {/* Budget */}
                  <div style={{ fontSize: '12px', fontWeight: 800, color: '#2563EB', marginBottom: '8px' }}>
                    {card.budget}
                  </div>

                  {/* Location & Last Contact */}
                  <div style={{ fontSize: '11px', color: '#64748B', display: 'flex', flexDirection: 'column', gap: '3px', marginBottom: '10px' }}>
                    <div>📍 {card.location}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#94A3B8' }}>
                      <Clock size={11} />
                      <span>{card.lastContact}</span>
                    </div>
                  </div>

                  {/* AI Next Action Box */}
                  <div style={{
                    padding: '8px 10px',
                    borderRadius: '6px',
                    backgroundColor: '#EFF6FF',
                    border: '1px solid #BFDBFE',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#1D4ED8',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <Zap size={12} style={{ color: '#F59E0B', flexShrink: 0 }} />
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

      {/* 5. Floating AI Copilot Action Pill (Bottom Right) */}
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
        <span style={{
          width: '16px',
          height: '16px',
          borderRadius: '50%',
          backgroundColor: '#EF4444',
          color: '#FFFFFF',
          fontSize: '9px',
          fontWeight: 900,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1px solid #FFFFFF'
        }}>
          2
        </span>
      </button>

    </div>
  );
}
