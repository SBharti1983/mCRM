import React from 'react';
import { Plus, Clock, DollarSign, ChevronRight, Filter, AlertTriangle } from 'lucide-react';
import { AnimatedNumber } from './AnimatedNumber';

export function PipelineBoard({ stages, leads, onSelectLead }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* Screen Header with One Primary Action */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-4)' }}>
        <div>
          <h1 className="page-title">Sales Pipeline Velocity</h1>
          <p className="secondary-text" style={{ marginTop: '4px', fontSize: 'var(--text-base)' }}>
            Track deals from initial prospect to contract closing. Total Active Value: <strong><AnimatedNumber value="$54.5M" /></strong>
          </p>
        </div>

        {/* ONE PRIMARY ACTION BUTTON */}
        <button className="btn btn-primary" style={{ height: 'var(--button-height)', padding: '0 var(--space-6)', fontSize: 'var(--text-base)' }}>
          <Plus size={20} />
          Add Luxury Opportunity
        </button>
      </div>

      {/* Filter Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: 'var(--surface-card)', padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <Filter size={16} style={{ color: 'var(--text-muted)' }} />
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>Quick Filters:</span>
          <button className="btn btn-primary" style={{ height: '30px', padding: '0 12px', fontSize: '12px' }}>All Active Deals</button>
          <button className="btn btn-ghost" style={{ height: '30px', padding: '0 12px', fontSize: '12px' }}>High Value ($5M+)</button>
          <button className="btn btn-ghost" style={{ height: '30px', padding: '0 12px', fontSize: '12px' }}>Stale SLA (&gt;24h)</button>
        </div>
        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Pipedrive-Inspired Velocity</span>
      </div>

      {/* Kanban Stages Grid (4 Columns) */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 'var(--space-6)',
        alignItems: 'flex-start'
      }}>
        {stages.map((stage) => {
          const stageLeads = leads.filter(l => l.stage === stage.id);
          return (
            <div key={stage.id} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {/* Stage Header Card */}
              <div className="card-hover" style={{
                padding: 'var(--space-4)',
                backgroundColor: 'var(--surface-card)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border)',
                borderTop: `4px solid ${stage.color}`
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-main)' }}>{stage.name}</h3>
                  <span className="badge badge-accent" style={{ fontSize: '11px' }}>{stageLeads.length}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--accent)' }}>
                    <AnimatedNumber value={stage.totalValue} />
                  </div>
                  <span style={{ fontSize: '10px', fontWeight: 600, color: 'var(--success)' }}>
                    ⚡ AI Confidence 92%
                  </span>
                </div>
              </div>

              {/* Deal Cards Container */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', minHeight: '300px' }}>
                {stageLeads.map((lead) => (
                  <div
                    key={lead.id}
                    onClick={() => onSelectLead(lead)}
                    className="card card-hover"
                    style={{
                      padding: 'var(--space-4)',
                      borderRadius: 'var(--radius-md)',
                      cursor: 'pointer',
                      borderLeft: '3px solid var(--accent)'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                      <span className="caption-text" style={{ textTransform: 'uppercase' }}>{lead.source}</span>
                      <span className="badge badge-success" style={{ fontSize: '10px' }}>Fit: {lead.intentScore}%</span>
                    </div>

                    <h4 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-main)', marginBottom: '4px' }}>
                      {lead.name}
                    </h4>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--accent)', marginBottom: '10px' }}>
                      {lead.budget}
                    </div>

                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Clock size={12} />
                      <span>Contact: {lead.lastContact}</span>
                    </div>

                    {/* Next Action Box */}
                    <div style={{
                      padding: '6px 10px',
                      backgroundColor: 'var(--surface)',
                      borderRadius: '6px',
                      fontSize: '11px',
                      fontWeight: 500,
                      color: 'var(--text-main)',
                      border: '1px solid var(--border-light)'
                    }}>
                      ⚡ {lead.nextAction}
                    </div>
                  </div>
                ))}

                {stageLeads.length === 0 && (
                  <div style={{
                    padding: 'var(--space-8) var(--space-4)',
                    textAlign: 'center',
                    backgroundColor: 'var(--surface)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px dashed var(--border)',
                    color: 'var(--text-subtle)',
                    fontSize: '13px'
                  }}>
                    No active deals in this stage
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
