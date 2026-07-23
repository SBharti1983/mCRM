import React from 'react';
import { Sparkles, Flame, Phone, MessageSquare, ChevronRight, TrendingUp, Trophy, Activity, CheckCircle, Building } from 'lucide-react';
import { AnimatedNumber } from '../AnimatedNumber';
import { SparklineChart } from '../SparklineChart';

export function MAgentDashboard({ kpis, leads, onSelectLead, onOpenQuickActions }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', paddingBottom: '80px' }}>
      {/* Mobile Title & Primary Action */}
      <div>
        <h1 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--text-main)' }}>Agent Mobile Command</h1>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>
          Close deals on the go. 12 hot buyers active today.
        </p>
      </div>

      {/* 1-Tap Primary Action Banner */}
      <button
        onClick={() => onSelectLead(leads[0])}
        className="btn btn-primary"
        style={{ width: '100%', height: '48px', fontSize: '15px', borderRadius: 'var(--radius-md)' }}
      >
        <Sparkles size={18} />
        Next Best Action
      </button>

      {/* 2x2 Compact Mobile KPI Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        {kpis.map((kpi, idx) => {
          const isHero = idx === 0;
          return (
            <div key={kpi.id} className="card-hover" style={{
              padding: '12px',
              backgroundColor: 'var(--surface-card)',
              borderRadius: 'var(--radius-md)',
              border: isHero ? '1px solid rgba(37, 99, 235, 0.25)' : '1px solid var(--border)',
              background: isHero ? 'linear-gradient(135deg, var(--surface-card) 0%, rgba(37, 99, 235, 0.04) 100%)' : 'var(--surface-card)',
              boxShadow: 'var(--shadow)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '115px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span className="caption-text" style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)' }}>
                  {kpi.title}
                </span>
                <span className="badge badge-success" style={{ fontSize: '10px', fontWeight: 700, padding: '1px 6px' }}>
                  ↗ <AnimatedNumber value={kpi.change} />
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '6px' }}>
                <div>
                  <div style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-main)', lineHeight: 1.1 }}>
                    <AnimatedNumber value={kpi.value} />
                  </div>
                  <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', marginTop: '2px' }}>
                    {kpi.unitLabel || 'Active'}
                  </div>
                </div>

                {/* Mobile Mini Sparkline Area Chart */}
                <SparklineChart data={kpi.sparkline} width={54} height={22} color="var(--accent)" />
              </div>

              <div style={{ fontSize: '10px', color: 'var(--text-subtle)', marginTop: '4px', paddingTop: '4px', borderTop: '1px dashed var(--border-light)' }}>
                {kpi.vsPeriod || 'vs last week'}
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile Team Leaderboard */}
      <div style={{
        padding: '14px 16px',
        backgroundColor: 'var(--surface-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Trophy size={16} style={{ color: 'var(--accent)' }} /> Team Leaderboard
          </h3>
          <span className="caption-text">Q3 VOLUME</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 10px', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#F59E0B' }}>#1</span>
              <span style={{ fontSize: '13px', fontWeight: 600 }}>Alex Wright</span>
            </div>
            <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--accent)' }}>$8.2M</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 10px', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#94A3B8' }}>#2</span>
              <span style={{ fontSize: '13px', fontWeight: 600 }}>Sophia Laurent</span>
            </div>
            <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--accent)' }}>$6.1M</span>
          </div>
        </div>
      </div>

      {/* Mobile Recent Activity Feed */}
      <div style={{
        padding: '14px 16px',
        backgroundColor: 'var(--surface-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Activity size={16} style={{ color: 'var(--accent)' }} /> Activity Stream
          </h3>
          <span className="badge badge-success" style={{ fontSize: '10px' }}>● Live</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 10px', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle size={14} style={{ color: 'var(--success)' }} />
              <span style={{ fontSize: '12px', fontWeight: 600 }}>Marcus completed visit</span>
            </div>
            <span style={{ fontSize: '11px', color: 'var(--accent)' }}>2m ago</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 10px', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Phone size={14} style={{ color: 'var(--accent)' }} />
              <span style={{ fontSize: '12px', fontWeight: 600 }}>Sophia called buyer</span>
            </div>
            <span style={{ fontSize: '11px', color: 'var(--accent)' }}>12m ago</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 10px', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Building size={14} style={{ color: 'var(--accent)' }} />
              <span style={{ fontSize: '12px', fontWeight: 600 }}>Rohan booked property</span>
            </div>
            <span style={{ fontSize: '11px', color: 'var(--accent)' }}>1h ago</span>
          </div>
        </div>
      </div>

      {/* Mobile Hot Leads List */}
      <div style={{
        padding: '16px',
        backgroundColor: 'var(--surface-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <h2 style={{ fontSize: '16px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Flame size={18} style={{ color: 'var(--accent)' }} /> Hot Buyers
          </h2>
          <span className="badge badge-accent">4 Active</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {leads.map((lead) => (
            <div
              key={lead.id}
              onClick={() => onSelectLead(lead)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px',
                backgroundColor: 'var(--surface)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-light)',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img
                  src={lead.avatar}
                  alt={lead.name}
                  style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-main)' }}>{lead.name}</div>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent)' }}>{lead.budget}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenQuickActions();
                  }}
                  className="btn btn-primary"
                  style={{ width: '32px', height: '32px', padding: 0 }}
                >
                  <Phone size={14} />
                </button>
                <ChevronRight size={16} style={{ color: 'var(--text-subtle)' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
