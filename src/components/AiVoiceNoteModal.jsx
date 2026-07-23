import React, { useState, useEffect } from 'react';
import { Mic, Square, Sparkles, X, Check, Calendar, FileText, Send, Clock, Layers, ArrowRight, Zap, Flame } from 'lucide-react';

export function AiVoiceNoteModal({ isOpen, onClose, leadName = 'Rohan Verma', onSaveVoiceNote }) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summaryReady, setSummaryReady] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [selectedSample, setSelectedSample] = useState(0);

  const sampleTranscripts = [
    {
      raw: '"Client prefers sea-facing villas under $5M. Wants a visit on Saturday."',
      summary: 'High intent buyer seeking sea-facing luxury villa under $5M budget; requested Saturday site visit.',
      preferences: [
        { label: 'Property Type', val: 'Sea-Facing Villa', color: '#3B82F6' },
        { label: 'Budget Limit', val: 'Under $5,000,000', color: '#10B981' },
        { label: 'Site Visit Target', val: 'Saturday (Upcoming)', color: '#F59E0B' }
      ],
      nextActions: [
        { title: 'Schedule Saturday Site Visit', time: 'Saturday 11:00 AM', tag: 'High Priority' },
        { title: 'Send Sea-Facing Villa Inventory Pitchbook', time: 'Today before 5 PM', tag: 'Auto Pitch' }
      ]
    },
    {
      raw: '"Looking for 4-bed penthouse in Beverly Hills, flexible on budget up to $6.5M. Needs private pool."',
      summary: 'Beverly Hills penthouse inquiry. Flexible budget up to $6.5M. Key requirement: Private infinity pool.',
      preferences: [
        { label: 'Property Type', val: '4-Bed Penthouse', color: '#8B5CF6' },
        { label: 'Location', val: 'Beverly Hills Crest', color: '#3B82F6' },
        { label: 'Must-Have Amenity', val: 'Private Infinity Pool', color: '#EF4444' }
      ],
      nextActions: [
        { title: 'Send Sky Villa Penthouse 12A Video Tour', time: 'Immediately', tag: 'Instant Send' },
        { title: 'Book Agent Inspection Call', time: 'Tomorrow 10:00 AM', tag: 'Follow-up' }
      ]
    }
  ];

  const currentSample = sampleTranscripts[selectedSample];

  // Timer simulation during recording
  useEffect(() => {
    let timer;
    if (isRecording) {
      timer = setInterval(() => {
        setRecordingSeconds(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRecording]);

  if (!isOpen) return null;

  const handleStartRecording = () => {
    setIsRecording(true);
    setRecordingSeconds(0);
    setSummaryReady(false);
    setIsSaved(false);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setIsSummarizing(true);
    setTimeout(() => {
      setIsSummarizing(false);
      setSummaryReady(true);
    }, 1600);
  };

  const formatTimer = (sec) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => {
      if (onSaveVoiceNote) {
        onSaveVoiceNote({
          leadName,
          transcript: currentSample.raw,
          summary: currentSample.summary,
          timestamp: 'Just now'
        });
      }
      onClose();
      setIsSaved(false);
      setSummaryReady(false);
    }, 1200);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 300,
      backgroundColor: 'rgba(15, 23, 42, 0.75)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      animation: 'fadeIn 0.15s ease-out'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '540px',
        backgroundColor: 'var(--surface-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid rgba(37, 99, 235, 0.35)',
        boxShadow: '0 25px 65px -12px rgba(0, 0, 0, 0.6), 0 0 30px rgba(37, 99, 235, 0.2)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Header */}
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
              <Mic size={20} className={isRecording ? 'pulse-ai' : ''} />
            </div>
            <div>
              <h3 style={{ fontSize: '17px', fontWeight: 800, color: 'var(--text-main)', margin: 0, letterSpacing: '-0.02em' }}>
                🎤 Voice Note Assistant
              </h3>
              <p style={{ fontSize: '11.5px', color: 'var(--text-muted)', margin: '2px 0 0 0' }}>
                Auto-Transcribe • Extract Preferences • Update Timeline • Suggest Actions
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

        {/* Main Body */}
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* STATE 1: Recording Control Area */}
          {!summaryReady && !isSummarizing && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', padding: '10px 0' }}>
              
              {/* Big Pulsing Mic Button */}
              <button
                onClick={isRecording ? handleStopRecording : handleStartRecording}
                style={{
                  width: '94px',
                  height: '94px',
                  borderRadius: '50%',
                  backgroundColor: isRecording ? '#EF4444' : '#2563EB',
                  color: '#FFFFFF',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: isRecording
                    ? '0 0 0 14px rgba(239, 68, 68, 0.25), 0 0 35px rgba(239, 68, 68, 0.6)'
                    : '0 0 0 10px rgba(37, 99, 235, 0.2), 0 10px 25px rgba(37, 99, 235, 0.45)',
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              >
                {isRecording ? <Square size={36} /> : <Mic size={40} />}
              </button>

              {/* Status Indicator */}
              <div style={{ textAlign: 'center' }}>
                {isRecording ? (
                  <div>
                    <div style={{ fontSize: '18px', fontWeight: 800, color: '#EF4444', letterSpacing: '0.05em' }}>
                      ● RECORDING VOICE NOTE ({formatTimer(recordingSeconds)})
                    </div>
                    <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '4px' }}>
                      Speak notes after call or visit with <strong>{leadName}</strong>...
                    </div>
                  </div>
                ) : (
                  <div>
                    <div style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-main)' }}>
                      Tap Microphone to Record Voice Note
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                      No typing required. Zenexa AI handles transcription, extraction & timeline updates.
                    </div>
                  </div>
                )}
              </div>

              {/* Sample Voice Note Quick Try Selector */}
              {!isRecording && (
                <div style={{
                  width: '100%',
                  marginTop: '6px',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)'
                }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-subtle)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    💡 TRY EXAMPLE VOICE TRANSCRIPT:
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {sampleTranscripts.map((sample, idx) => (
                      <div
                        key={idx}
                        onClick={() => { setSelectedSample(idx); handleStopRecording(); }}
                        className="card-hover"
                        style={{
                          padding: '8px 12px',
                          borderRadius: '8px',
                          border: selectedSample === idx ? '1px solid #2563EB' : '1px solid var(--border-light)',
                          backgroundColor: selectedSample === idx ? 'rgba(37, 99, 235, 0.08)' : 'var(--surface-card)',
                          fontSize: '12px',
                          fontWeight: 600,
                          color: 'var(--text-main)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between'
                        }}
                      >
                        <span style={{ fontStyle: 'italic', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {sample.raw}
                        </span>
                        <span style={{ fontSize: '11px', color: '#2563EB', fontWeight: 700, flexShrink: 0, paddingLeft: '8px' }}>
                          Process →
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STATE 2: AI Processing Spinner */}
          {isSummarizing && (
            <div style={{ padding: '36px 0', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
              <Sparkles size={40} className="pulse-ai" style={{ color: '#2563EB' }} />
              <div>
                <div style={{ fontSize: '17px', fontWeight: 800, color: 'var(--text-main)' }}>
                  Transcribing & Processing Audio...
                </div>
                <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '4px' }}>
                  Parsing client preferences, updating timeline & building next actions
                </div>
              </div>
            </div>
          )}

          {/* STATE 3: AI Intelligence Result (All 4 Automated CRM Steps Visualized) */}
          {summaryReady && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              
              {/* Step 1: Transcribe Audio */}
              <div style={{
                padding: '12px 14px',
                borderRadius: '12px',
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px'
              }}>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#3B82F6', textTransform: 'uppercase', letterSpacing: '0.04em', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>🗣️</span> 1. TRANSCRIBED AUDIO
                </div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-main)', fontStyle: 'italic', lineHeight: 1.45 }}>
                  {currentSample.raw}
                </div>
              </div>

              {/* Step 2: Extract Preferences */}
              <div style={{
                padding: '12px 14px',
                borderRadius: '12px',
                backgroundColor: 'rgba(16, 185, 129, 0.06)',
                border: '1px solid rgba(16, 185, 129, 0.25)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
              }}>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#10B981', textTransform: 'uppercase', letterSpacing: '0.04em', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>🎯</span> 2. EXTRACTED PREFERENCES
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {currentSample.preferences.map((pref, i) => (
                    <div key={i} style={{
                      padding: '4px 10px',
                      borderRadius: '8px',
                      backgroundColor: 'var(--surface-card)',
                      border: `1px solid ${pref.color}40`,
                      fontSize: '11.5px',
                      fontWeight: 700,
                      color: 'var(--text-main)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}>
                      <span style={{ color: pref.color }}>● {pref.label}:</span>
                      <span>{pref.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 3: Update Lead Timeline */}
              <div style={{
                padding: '10px 14px',
                borderRadius: '10px',
                backgroundColor: 'rgba(139, 92, 246, 0.06)',
                border: '1px solid rgba(139, 92, 246, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '12px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '14px' }}>📅</span>
                  <span style={{ fontWeight: 700, color: 'var(--text-main)' }}>3. LEAD TIMELINE:</span>
                  <span style={{ color: 'var(--text-muted)' }}>Logged entry to <strong>{leadName}</strong></span>
                </div>
                <span className="badge badge-success" style={{ fontSize: '10px', fontWeight: 800 }}>Auto-Synced</span>
              </div>

              {/* Step 4: Suggest Next Actions */}
              <div style={{
                padding: '12px 14px',
                borderRadius: '12px',
                backgroundColor: 'rgba(245, 158, 11, 0.06)',
                border: '1px solid rgba(245, 158, 11, 0.25)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
              }}>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#D97706', textTransform: 'uppercase', letterSpacing: '0.04em', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>⚡</span> 4. SUGGESTED NEXT ACTIONS
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {currentSample.nextActions.map((act, i) => (
                    <div key={i} style={{
                      padding: '8px 12px',
                      borderRadius: '8px',
                      backgroundColor: 'var(--surface-card)',
                      border: '1px solid var(--border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-main)' }}>{act.title}</span>
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>• {act.time}</span>
                      </div>
                      <span className="badge badge-accent" style={{ fontSize: '10px', fontWeight: 800 }}>
                        {act.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{
          padding: '14px 20px',
          borderTop: '1px solid var(--border)',
          backgroundColor: 'var(--surface)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <button
            onClick={onClose}
            className="btn btn-secondary"
            style={{ height: '38px', fontSize: '12.5px' }}
          >
            Close
          </button>

          {summaryReady && (
            <button
              onClick={handleSave}
              className="btn btn-primary"
              style={{ height: '38px', fontSize: '13px', gap: '8px', background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)', fontWeight: 700 }}
            >
              {isSaved ? (
                <>
                  <Check size={16} /> Saved to {leadName}'s Timeline!
                </>
              ) : (
                <>
                  <Sparkles size={16} /> Save AI Note & Timeline Update
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
