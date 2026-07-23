import React, { useState } from 'react';
import { Clock, ChevronRight } from 'lucide-react';

export function MPipelineBoard({ stages, leads, onSelectLead }) {
  const [selectedStage, setSelectedStage] = useState('viewing');

  const stageLeads = leads.filter(l => l.stage === selectedStage);
  const currentStageObj = stages.find(s => s.id === selectedStage) || stages[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', paddingBottom: '80px' }}>
      <div>
        <h1 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--text-main)' }}>Mobile Pipeline</h1>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Tap a stage to filter active deals.</p>
      </div>

      {/* Swipeable Stage Tabs */}
      <div style={{
        display: 'flex',
        gap: '8px',
        overflowX: 'auto',
        paddingBottom: '4px',
        scrollbarWidth: 'none'
      }}>
        {stages.map((stg) => {
          const isSelected = selectedStage === stg.id;
          return (
            <button
              key={stg.id}
              onClick={() => setSelectedStage(stg.id)}
              className={`btn ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
              style={{
                height: '36px',
                padding: '0 12px',
                fontSize: '12px',
                whiteSpace: 'nowrap',
                flexShrink: 0
              }}
            >
              {stg.name} ({leads.filter(l => l.stage === stg.id).length})
            </button>
          );
        })}
      </div>

      {/* Stage Value Summary Banner */}
      <div style={{
        padding: '12px 16px',
        backgroundColor: 'var(--surface-card)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)',
        borderLeft: `4px solid ${currentStageObj.color}`,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Stage Value</span>
          <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--accent)' }}>{currentStageObj.totalValue}</div>
        </div>
        <span className="badge badge-accent">{stageLeads.length} Deals</span>
      </div>

      {/* Stacked Mobile Deal Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {stageLeads.map((lead) => (
          <div
            key={lead.id}
            onClick={() => onSelectLead(lead)}
            style={{
              padding: '14px',
              backgroundColor: 'var(--surface-card)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow)',
              cursor: 'pointer'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-subtle)' }}>{lead.source}</span>
              <span className="badge badge-success" style={{ fontSize: '10px' }}>Fit: {lead.intentScore}%</span>
            </div>

            <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-main)' }}>{lead.name}</h3>
            <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--accent)', margin: '2px 0 8px 0' }}>
              {lead.budget}
            </div>

            <div style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
              <Clock size={12} />
              <span>Contact: {lead.lastContact}</span>
            </div>

            <div style={{
              padding: '6px 10px',
              backgroundColor: 'var(--surface)',
              borderRadius: '6px',
              fontSize: '11px',
              color: 'var(--text-main)'
            }}>
              ⚡ {lead.nextAction}
            </div>
          </div>
        ))}

        {stageLeads.length === 0 && (
          <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>
            No deals in this stage.
          </div>
        )}
      </div>
    </div>
  );
}
