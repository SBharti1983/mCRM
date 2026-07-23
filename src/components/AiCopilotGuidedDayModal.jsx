import React, { useState } from 'react';
import { Sparkles, X, Phone, FileText, Navigation, Mic, Bot, Check, ArrowRight, Clock, MapPin, AlertCircle, PlayCircle, Trophy, Flame } from 'lucide-react';

export function AiCopilotGuidedDayModal({ isOpen, onClose }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0); // 0 = Briefing Screen, 1..5 = Guided Steps
  const [isCompleted, setIsCompleted] = useState(false);

  if (!isOpen) return null;

  const highlights = [
    { icon: Phone, color: '#EF4444', text: 'Call Aarav before 9:30 AM.', tag: 'High Priority' },
    { icon: FileText, color: '#3B82F6', text: 'Sophia opened your proposal 3 times.', tag: 'Hot Buyer' },
    { icon: AlertCircle, color: '#F59E0B', text: "Marcus hasn't replied in 4 days.", tag: 'Re-engage' },
    { icon: MapPin, color: '#10B981', text: 'One luxury buyer is within 2 km.', tag: 'Near You' },
    { icon: Clock, color: '#8B5CF6', text: 'Your site visit starts in 45 minutes.', tag: 'Upcoming' }
  ];

  const steps = [
    {
      stepNum: 1,
      title: '📞 Call Aarav Mehta',
      desc: 'Follow up on Sky Villa brochure. Aarav opened it 4 times this morning.',
      actionText: '📞 Call Aarav Now',
      color: '#3B82F6',
      lead: 'Aarav Mehta (+1 310 892-4102)'
    },
    {
      stepNum: 2,
      title: '📄 Send Proposal to Sophia',
      desc: 'Sophia reviewed your pitch deck 3 times today. Send financing terms.',
      actionText: '📄 1-Tap Send Pitchbook',
      color: '#10B981',
      lead: 'Sophia Williams'
    },
    {
      stepNum: 3,
      title: '🏠 Navigate to Site Visit',
      desc: 'Pali Hill Duplex site visit with Marcus Chen starts in 45 minutes.',
      actionText: '📍 Open GPS Navigation',
      color: '#F59E0B',
      lead: 'Marcus Chen (Pali Hill)'
    },
    {
      stepNum: 4,
      title: '🎤 Record Voice Note',
      desc: 'Capture site visit feedback, budget adjustments & client impressions.',
      actionText: '🎤 Record Site Visit Note',
      color: '#8B5CF6',
      lead: 'Marcus Chen'
    },
    {
      stepNum: 5,
      title: '🤖 AI Creates Follow-up',
      desc: 'Zenexa AI auto-generates follow-up tasks, SMS reminders & timeline entries.',
      actionText: '🤖 Auto-Sync CRM & Complete Day',
      color: '#EC4899',
      lead: 'AI Copilot'
    }
  ];

  const currentStep = steps[currentStepIndex - 1];

  const handleNextStep = () => {
    if (currentStepIndex < 5) {
      setCurrentStepIndex(currentStepIndex + 1);
    } else {
      setIsCompleted(true);
      setTimeout(() => {
        setIsCompleted(false);
        setCurrentStepIndex(0);
        onClose();
      }, 1500);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 300,
      backgroundColor: 'rgba(15, 23, 42, 0.75)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      animation: 'fadeIn 0.18s ease-out'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '520px',
        backgroundColor: 'var(--surface-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid rgba(37, 99, 235, 0.35)',
        boxShadow: '0 25px 65px -12px rgba(0, 0, 0, 0.6), 0 0 35px rgba(37, 99, 235, 0.25)',
        overflow: 'hidden',
        animation: 'slideUp 0.22s cubic-bezier(0.16, 1, 0.3, 1)'
      }}>
        {/* Header */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border)',
          background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.1) 0%, var(--surface-card) 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '38px',
              height: '38px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(37, 99, 235, 0.4)'
            }}>
              <Bot size={22} className="pulse-ai" />
            </div>
            <div>
              <h3 style={{ fontSize: '17px', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>
                🤖 Zenexa AI Copilot
              </h3>
              <p style={{ fontSize: '11.5px', color: 'var(--text-muted)', margin: '2px 0 0 0' }}>
                {currentStepIndex === 0 ? 'Smart Guided Day Plan' : `Active Guided Workflow • Step ${currentStepIndex} of 5`}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="btn btn-ghost" style={{ padding: '6px', height: 'auto' }}>
            <X size={18} />
          </button>
        </div>

        {/* SCREEN 0: BRIEFING SCREEN */}
        {currentStepIndex === 0 && (
          <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div>
              <h2 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-main)', margin: 0, letterSpacing: '-0.02em' }}>
                👋 Good Morning, Rohan
              </h2>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
                Zenexa Copilot analyzed your CRM pipeline. You have <strong>5 important tasks today</strong>.
              </p>
            </div>

            {/* 5 Highlighted Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {highlights.map((item, idx) => {
                const ItemIcon = item.icon;
                return (
                  <div
                    key={idx}
                    className="card-hover"
                    style={{
                      padding: '10px 14px',
                      borderRadius: '12px',
                      backgroundColor: 'var(--surface)',
                      border: '1px solid var(--border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <ItemIcon size={18} style={{ color: item.color, flexShrink: 0 }} />
                      <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-main)' }}>
                        {item.text}
                      </span>
                    </div>
                    <span className="badge" style={{ fontSize: '10px', fontWeight: 800, color: item.color, backgroundColor: `${item.color}15`, border: `1px solid ${item.color}30` }}>
                      {item.tag}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Primary CTA: Start My Day */}
            <button
              onClick={() => setCurrentStepIndex(1)}
              className="btn btn-primary"
              style={{
                width: '100%',
                height: '46px',
                borderRadius: 'var(--radius-md)',
                fontSize: '15px',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
                boxShadow: '0 8px 25px rgba(37, 99, 235, 0.45)',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                marginTop: '4px'
              }}
            >
              <PlayCircle size={20} />
              <span>Start My Day →</span>
            </button>
          </div>
        )}

        {/* SCREEN 1..5: STEP-BY-STEP GUIDED EXECUTION PLAYER */}
        {currentStepIndex > 0 && !isCompleted && (
          <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Step Progress Tracker Bar */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
              {[1, 2, 3, 4, 5].map((s) => (
                <div
                  key={s}
                  style={{
                    flex: 1,
                    height: '6px',
                    borderRadius: '3px',
                    backgroundColor: s <= currentStepIndex ? '#2563EB' : 'var(--border)',
                    transition: 'all 0.25s ease'
                  }}
                />
              ))}
            </div>

            {/* Workflow Diagram Indicator */}
            <div style={{
              padding: '10px 14px',
              borderRadius: '10px',
              backgroundColor: 'rgba(37, 99, 235, 0.06)',
              border: '1px solid rgba(37, 99, 235, 0.2)',
              fontSize: '11.5px',
              fontWeight: 700,
              color: '#2563EB',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px'
            }}>
              <span>📞 Call</span> → <span>📄 Proposal</span> → <span>🏠 Visit</span> → <span>🎤 Voice Note</span> → <span>🤖 AI Sync</span>
            </div>

            {/* Active Step Card */}
            <div style={{
              padding: '20px',
              borderRadius: '16px',
              backgroundColor: 'var(--surface)',
              border: `1.5px solid ${currentStep.color}`,
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span className="badge" style={{ backgroundColor: `${currentStep.color}18`, color: currentStep.color, fontWeight: 800, fontSize: '11px' }}>
                  STEP {currentStep.stepNum} OF 5
                </span>
                <span style={{ fontSize: '11.5px', color: 'var(--text-muted)', fontWeight: 600 }}>
                  Target: {currentStep.lead}
                </span>
              </div>

              <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>
                {currentStep.title}
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.45 }}>
                {currentStep.desc}
              </p>
            </div>

            {/* Step Action Button */}
            <button
              onClick={handleNextStep}
              className="btn btn-primary"
              style={{
                width: '100%',
                height: '46px',
                borderRadius: 'var(--radius-md)',
                fontSize: '14.5px',
                fontWeight: 800,
                background: `linear-gradient(135deg, ${currentStep.color} 0%, #1D4ED8 100%)`,
                boxShadow: `0 8px 25px ${currentStep.color}40`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <span>{currentStep.actionText}</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* SCREEN 6: DAY COMPLETED CELEBRATION */}
        {isCompleted && (
          <div style={{ padding: '40px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Trophy size={34} />
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>
              🎉 All 5 Guided Tasks Completed!
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>
              Zenexa AI updated client timelines, sent pitchbooks & logged voice notes.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
