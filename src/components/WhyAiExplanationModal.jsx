import React, { useState } from 'react';
import { Sparkles, X, CheckCircle, TrendingUp, DollarSign, MapPin, Search, Users, ShieldCheck, ArrowRight, CheckSquare, Zap } from 'lucide-react';
import { AIConfidenceRing } from './AgentDashboard';

export function WhyAiExplanationModal({ isOpen, onClose, lead }) {
  const [filterCategory, setFilterCategory] = useState('all');
  const [completedBoosters, setCompletedBoosters] = useState({});

  if (!isOpen || !lead) return null;

  const leadName = lead.name || 'Rohan Verma';
  const score = lead.intentScore || 94;

  const reasoningFactors = [
    {
      category: 'financial',
      icon: DollarSign,
      color: '#10B981',
      title: 'Budget Match (98% Alignment)',
      detail: `Buyer budget of ${lead.budget || '$4.5M - $6.0M'} perfectly aligns with current luxury inventory ($5.25M average listing).`
    },
    {
      category: 'behavioral',
      icon: MapPin,
      color: '#3B82F6',
      title: 'Preferred Location & Property Type',
      detail: `High affinity for Sky Penthouse 12A & oceanfront estates with private pools & high ceilings.`
    },
    {
      category: 'behavioral',
      icon: Search,
      color: '#8B5CF6',
      title: 'Search Velocity & Engagement',
      detail: `Viewed Sky Villa Penthouse 12A 4 times in the past 24 hours & downloaded digital brochure.`
    },
    {
      category: 'financial',
      icon: TrendingUp,
      color: '#F59E0B',
      title: 'Closing Probability (94%)',
      detail: `AI predicts 94% closing probability within 18 days based on liquid assets & pre-approval status.`
    },
    {
      category: 'historical',
      icon: Users,
      color: '#EC4899',
      title: 'Similar Past Buyer Cohorts',
      detail: `Matches behavioral footprint of 14 luxury penthouse transactions closed by top brokers.`
    }
  ];

  const filteredFactors = filterCategory === 'all'
    ? reasoningFactors
    : reasoningFactors.filter(f => f.category === filterCategory);

  const boosterTasks = [
    { id: '1', title: 'Send Penthouse 3D Video Tour', boost: '+3.2%', category: 'High Impact' },
    { id: '2', title: 'Schedule Site Tour before 5 PM Today', boost: '+2.5%', category: 'Urgent' },
    { id: '3', title: 'Share HOA Coverage Breakdown', boost: '+1.8%', category: 'Info' }
  ];

  const toggleBooster = (id) => {
    setCompletedBoosters(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 210,
      backgroundColor: 'rgba(15, 23, 42, 0.65)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      animation: 'fadeIn 0.15s ease-out'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '560px',
        maxHeight: '90vh',
        backgroundColor: 'var(--surface-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid rgba(37, 99, 235, 0.35)',
        boxShadow: '0 25px 65px -12px rgba(0, 0, 0, 0.6), 0 0 35px rgba(37, 99, 235, 0.25)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Header Bar */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border)',
          backgroundColor: 'var(--surface)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              backgroundColor: 'rgba(37, 99, 235, 0.14)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#3B82F6'
            }}>
              <Sparkles size={20} className="pulse-ai" />
            </div>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
                Why AI Recommends {leadName}?
              </h3>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>
                Zenexa AI Real-Time Explainability & Model Transparency
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="btn btn-ghost"
            style={{ width: '32px', height: '32px', padding: 0 }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Score & Confidence Summary Banner */}
        <div style={{
          padding: '16px 20px',
          backgroundColor: 'rgba(37, 99, 235, 0.06)',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Overall AI Match Score
            </div>
            <div style={{ fontSize: '22px', fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>{score}% Match</span>
              <span className="badge badge-success" style={{ fontSize: '11px' }}>🟢 High Intent</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '2px' }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-subtle)' }}>
              AI Model Confidence
            </div>
            <AIConfidenceRing value={94.8} size={22} strokeWidth={2.5} />
          </div>
        </div>

        {/* Filter Category Tabs */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '10px 20px 4px 20px',
          borderBottom: '1px solid var(--border-light)'
        }}>
          {[
            { id: 'all', label: '🔥 All Signals (5)' },
            { id: 'financial', label: '💰 Financial' },
            { id: 'behavioral', label: '🎯 Behavioral' },
            { id: 'historical', label: '📊 Historical' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setFilterCategory(tab.id)}
              style={{
                padding: '4px 10px',
                fontSize: '11px',
                fontWeight: 700,
                borderRadius: '6px',
                border: filterCategory === tab.id ? '1px solid rgba(37, 99, 235, 0.4)' : '1px solid transparent',
                backgroundColor: filterCategory === tab.id ? 'rgba(37, 99, 235, 0.12)' : 'transparent',
                color: filterCategory === tab.id ? '#3B82F6' : 'var(--text-muted)',
                cursor: 'pointer'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Scrollable Content Body */}
        <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '14px', overflowY: 'auto' }}>
          {/* Reasoning Factors List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {filteredFactors.map((factor, idx) => {
              const Icon = factor.icon;
              return (
                <div key={idx} className="card-hover" style={{
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px'
                }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: factor.color,
                    flexShrink: 0
                  }}>
                    <Icon size={16} />
                  </div>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-main)', marginBottom: '2px' }}>
                      {factor.title}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                      {factor.detail}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Actionable Score Booster Checklist */}
          <div style={{
            padding: '14px',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'rgba(37, 99, 235, 0.04)',
            border: '1px solid rgba(37, 99, 235, 0.2)'
          }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#3B82F6', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Zap size={14} className="pulse-ai" />
              <span>How to Boost Closing Score to 99%?</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {boosterTasks.map((task) => {
                const isChecked = !!completedBoosters[task.id];
                return (
                  <div
                    key={task.id}
                    onClick={() => toggleBooster(task.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 10px',
                      backgroundColor: isChecked ? 'rgba(16, 185, 129, 0.1)' : 'var(--surface-card)',
                      border: isChecked ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid var(--border)',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <CheckSquare size={14} style={{ color: isChecked ? '#10B981' : 'var(--text-muted)' }} />
                      <span style={{ textDecoration: isChecked ? 'line-through' : 'none', color: isChecked ? 'var(--text-muted)' : 'var(--text-main)', fontWeight: 500 }}>
                        {task.title}
                      </span>
                    </div>
                    <span style={{ fontSize: '10px', fontWeight: 700, color: '#10B981', backgroundColor: 'rgba(16, 185, 129, 0.15)', padding: '1px 6px', borderRadius: '4px' }}>
                      {task.boost}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Bar */}
        <div style={{
          padding: '12px 20px',
          borderTop: '1px solid var(--border)',
          backgroundColor: 'var(--surface)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '11px',
          color: 'var(--text-subtle)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#10B981', fontWeight: 600 }}>
            <ShieldCheck size={14} />
            <span>100% Verifiable Real Estate AI Model</span>
          </div>
          <button
            onClick={onClose}
            className="btn btn-secondary"
            style={{ height: '32px', fontSize: '12px', padding: '0 14px' }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
