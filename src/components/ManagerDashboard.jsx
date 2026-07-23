import React from 'react';
import { ShieldCheck, AlertCircle, UserCheck, TrendingUp, RefreshCw, Zap } from 'lucide-react';
import { AnimatedNumber } from './AnimatedNumber';
import { SparklineChart } from './SparklineChart';

export function ManagerDashboard({ leads, onSelectLead }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* Screen Header with One Primary Action */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-4)' }}>
        <div>
          <h1 className="page-title">Sales Floor Command</h1>
          <p className="secondary-text" style={{ marginTop: '4px', fontSize: 'var(--text-base)' }}>
            Track team performance, SLA response speeds, and unclog deal bottlenecks.
          </p>
        </div>

        {/* ONE PRIMARY ACTION BUTTON */}
        <button className="btn btn-primary" style={{ height: 'var(--button-height)', padding: '0 var(--space-6)', fontSize: 'var(--text-base)' }}>
          <Zap size={20} />
          Unclog Stale Bottlenecks
        </button>
      </div>

      {/* 4 Team KPI Cards with Mini Sparklines */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-6)' }}>
        <div className="card card-hover" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '18px 20px', height: '130px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div className="caption-text">Active Sales Agents</div>
              <div style={{ fontSize: '24px', fontWeight: 700, marginTop: '2px' }}>
                <AnimatedNumber value="14 Active" />
              </div>
            </div>
            <SparklineChart data={[10, 12, 11, 13, 12, 14]} width={64} height={24} color="var(--success)" />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '6px', borderTop: '1px dashed var(--border-light)' }}>
            <span className="badge badge-success"><UserCheck size={12} /> 100% SLA</span>
            <span style={{ fontSize: '11px', color: 'var(--text-subtle)' }}>vs 92% goal</span>
          </div>
        </div>

        <div className="card card-hover" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '18px 20px', height: '130px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div className="caption-text">Avg Response Speed</div>
              <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--accent)', marginTop: '2px' }}>
                <AnimatedNumber value="8.4 Mins" />
              </div>
            </div>
            <SparklineChart data={[15, 12, 11, 9.5, 9, 8.4]} width={64} height={24} color="var(--accent)" />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '6px', borderTop: '1px dashed var(--border-light)' }}>
            <span className="badge badge-accent"><TrendingUp size={12} /> Fast</span>
            <span style={{ fontSize: '11px', color: 'var(--text-subtle)' }}>vs 15m avg</span>
          </div>
        </div>

        <div className="card card-hover" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '18px 20px', height: '130px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div className="caption-text">Stale Leads (&gt;24h)</div>
              <div style={{ fontSize: '24px', fontWeight: 700, color: '#EF4444', marginTop: '2px' }}>
                <AnimatedNumber value="2 Leads" />
              </div>
            </div>
            <SparklineChart data={[8, 6, 5, 4, 3, 2]} width={64} height={24} color="#EF4444" />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '6px', borderTop: '1px dashed var(--border-light)' }}>
            <span className="badge badge-warning"><AlertCircle size={12} /> Action Needed</span>
            <span style={{ fontSize: '11px', color: 'var(--text-subtle)' }}>down from 8</span>
          </div>
        </div>

        <div className="card card-hover" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '18px 20px', height: '130px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div className="caption-text">Monthly Conversion</div>
              <div style={{ fontSize: '24px', fontWeight: 700, marginTop: '2px' }}>
                <AnimatedNumber value="38.4%" />
              </div>
            </div>
            <SparklineChart data={[28, 30, 32, 34, 36, 38.4]} width={64} height={24} color="var(--success)" />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '6px', borderTop: '1px dashed var(--border-light)' }}>
            <span className="badge badge-success"><AnimatedNumber value="+4.2%" /></span>
            <span style={{ fontSize: '11px', color: 'var(--text-subtle)' }}>vs last month</span>
          </div>
        </div>
      </div>

      {/* Agent Performance Table */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-5)' }}>
          <div>
            <h2 className="card-title">Agent Velocity Leaderboard</h2>
            <div style={{ fontSize: '11px', color: 'var(--text-subtle)', marginTop: '2px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>🕒 AI Last Updated 5s ago</span>
              <span>•</span>
              <span style={{ color: 'var(--accent)' }}>🧠 AI Learning Active</span>
            </div>
          </div>
          <button className="btn btn-ghost" style={{ height: '32px', fontSize: '12px' }}>
            <RefreshCw size={14} /> Refresh Floor Realtime
          </button>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Agent Name</th>
              <th>Active Deals</th>
              <th>Pipeline Volume</th>
              <th>Avg SLA Time</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ fontWeight: 600 }}>Sarah Jenkins (Senior Broker)</td>
              <td>12 Deals</td>
              <td style={{ fontWeight: 700, color: 'var(--accent)' }}><AnimatedNumber value="$18.4M" /></td>
              <td><span className="badge badge-success">4 mins</span></td>
              <td><button className="btn btn-ghost" style={{ height: '32px', fontSize: '12px' }}>View Deck</button></td>
            </tr>
            <tr>
              <td style={{ fontWeight: 600 }}>David Miller (Luxury Specialist)</td>
              <td>9 Deals</td>
              <td style={{ fontWeight: 700, color: 'var(--accent)' }}><AnimatedNumber value="$14.2M" /></td>
              <td><span className="badge badge-success">11 mins</span></td>
              <td><button className="btn btn-ghost" style={{ height: '32px', fontSize: '12px' }}>View Deck</button></td>
            </tr>
            <tr>
              <td style={{ fontWeight: 600 }}>Rachel Vance (Penthouse Lead)</td>
              <td>7 Deals</td>
              <td style={{ fontWeight: 700, color: 'var(--accent)' }}><AnimatedNumber value="$11.8M" /></td>
              <td><span className="badge badge-warning">28 mins</span></td>
              <td><button className="btn btn-ghost" style={{ height: '32px', fontSize: '12px' }}>Nudge Agent</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
