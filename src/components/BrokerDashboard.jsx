import React, { useState } from 'react';
import { PieChart, TrendingUp, DollarSign, ArrowUpRight, BarChart3, Sliders } from 'lucide-react';
import { AnimatedNumber } from './AnimatedNumber';
import { ProgressBar } from './ProgressBar';

export function BrokerDashboard() {
  const [multiplier, setMultiplier] = useState(1.0);

  const baseCommitted = 18.5;
  const baseHighProb = 14.2;
  const baseUpside = 9.8;

  const totalForecast = ((baseCommitted + baseHighProb * 0.75 + baseUpside * 0.4) * multiplier).toFixed(1);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* Screen Header with One Primary Action */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-4)' }}>
        <div>
          <h1 className="page-title">Executive Revenue Intelligence</h1>
          <p className="secondary-text" style={{ marginTop: '4px', fontSize: 'var(--text-base)' }}>
            Real-time brokerage cash-flow forecasting and high-value portfolio distribution.
          </p>
        </div>

        {/* ONE PRIMARY ACTION BUTTON */}
        <button className="btn btn-primary" style={{ height: 'var(--button-height)', padding: '0 var(--space-6)', fontSize: 'var(--text-base)' }}>
          <PieChart size={20} />
          Simulate Q3 Forecast Model
        </button>
      </div>

      {/* Forecast Metric Hero Card */}
      <div className="card card-hover" style={{
        backgroundColor: 'var(--surface-card)',
        border: '1px solid var(--accent)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 'var(--space-6)'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span className="caption-text" style={{ textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 700 }}>
              PROJECTED Q3 REVENUE FORECAST
            </span>
            <span className="badge badge-accent" style={{ fontSize: '10px', padding: '2px 8px' }}>
              🤖 AI Generated Model
            </span>
            <span className="badge badge-success" style={{ fontSize: '10px', padding: '2px 8px' }}>
              ⚡ AI Confidence 95.8%
            </span>
          </div>
          <div style={{ fontSize: '36px', fontWeight: 700, color: 'var(--text-main)', marginTop: '4px' }}>
            <AnimatedNumber value={`$${totalForecast}M`} /> USD
          </div>
          <p className="secondary-text" style={{ marginTop: '4px' }}>
            Weighted AI conversion score across 24 active high-net-worth deals.
          </p>
        </div>

        {/* Interactive Scenario Slider */}
        <div style={{
          width: '320px',
          padding: 'var(--space-4)',
          backgroundColor: 'var(--surface)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>
            <span><Sliders size={14} /> Market Scenario Slider</span>
            <span style={{ color: 'var(--accent)' }}><AnimatedNumber value={`${(multiplier * 100).toFixed(0)}%`} /> Yield</span>
          </div>
          <input
            type="range"
            min="0.8"
            max="1.4"
            step="0.05"
            value={multiplier}
            onChange={(e) => setMultiplier(parseFloat(e.target.value))}
            style={{ width: '100%', cursor: 'pointer', accentColor: 'var(--accent)' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-subtle)', marginTop: '4px' }}>
            <span>Bear Market (-20%)</span>
            <span>Bull Market (+40%)</span>
          </div>
        </div>
      </div>

      {/* 3 Forecast Probability Tiers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-6)' }}>
        <div className="card card-hover">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="badge badge-success">90% Probability</span>
            <span className="caption-text">TIER A</span>
          </div>
          <h3 className="card-title" style={{ marginTop: '8px' }}>Committed Closings</h3>
          <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--text-main)', margin: '8px 0' }}>
            <AnimatedNumber value={`$${(baseCommitted * multiplier).toFixed(1)}M`} />
          </div>
          <ProgressBar value={90} color="var(--success)" height="6px" style={{ marginBottom: '10px' }} />
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>4 Penthouses in closing escrow with signed contracts.</p>
        </div>

        <div className="card card-hover">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="badge badge-accent">75% Probability</span>
            <span className="caption-text">TIER B</span>
          </div>
          <h3 className="card-title" style={{ marginTop: '8px' }}>High-Likelihood Viewings</h3>
          <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--text-main)', margin: '8px 0' }}>
            <AnimatedNumber value={`$${(baseHighProb * multiplier).toFixed(1)}M`} />
          </div>
          <ProgressBar value={75} color="var(--accent)" height="6px" style={{ marginBottom: '10px' }} />
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>8 Waterfront villas in active price negotiation stage.</p>
        </div>

        <div className="card card-hover">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="badge badge-warning">40% Probability</span>
            <span className="caption-text">TIER C</span>
          </div>
          <h3 className="card-title" style={{ marginTop: '8px' }}>Upside Prospects</h3>
          <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--text-main)', margin: '8px 0' }}>
            <AnimatedNumber value={`$${(baseUpside * multiplier).toFixed(1)}M`} />
          </div>
          <ProgressBar value={40} color="#F59E0B" height="6px" style={{ marginBottom: '10px' }} />
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>12 Inbound VVIP inquiries undergoing AI matching.</p>
        </div>
      </div>
    </div>
  );
}
