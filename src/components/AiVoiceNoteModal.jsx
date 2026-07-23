import React, { useState, useEffect } from 'react';
import { Mic, Square, Sparkles, X, Check, Volume2, Calendar, FileText, Send } from 'lucide-react';

export function AiVoiceNoteModal({ isOpen, onClose, leadName = 'Rohan Verma' }) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summaryReady, setSummaryReady] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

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
    }, 1800);
  };

  const formatTimer = (sec) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => {
      onClose();
      setIsSaved(false);
      setSummaryReady(false);
    }, 1200);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 220,
      backgroundColor: 'rgba(15, 23, 42, 0.70)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      animation: 'fadeIn 0.15s ease-out'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '520px',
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
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              backgroundColor: 'rgba(37, 99, 235, 0.14)',
              color: '#3B82F6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Mic size={20} className={isRecording ? 'pulse-ai' : ''} />
            </div>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
                🎤 AI Site Visit Voice Recorder
              </h3>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>
                Speak naturally — Zenexa AI transcribes & summarizes key takeaways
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
        <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
          
          {/* STATE 1 & 2: Recording Control Area */}
          {!summaryReady && !isSummarizing && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', width: '100%' }}>
              
              {/* Big Pulsing Mic Button */}
              <button
                onClick={isRecording ? handleStopRecording : handleStartRecording}
                style={{
                  width: '90px',
                  height: '90px',
                  borderRadius: '50%',
                  backgroundColor: isRecording ? '#EF4444' : '#2563EB',
                  color: '#FFFFFF',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: isRecording
                    ? '0 0 0 12px rgba(239, 68, 68, 0.25), 0 0 30px rgba(239, 68, 68, 0.6)'
                    : '0 0 0 8px rgba(37, 99, 235, 0.2), 0 10px 25px rgba(37, 99, 235, 0.4)',
                  transition: 'all 0.25s ease'
                }}
              >
                {isRecording ? <Square size={36} /> : <Mic size={38} />}
              </button>

              {/* Status Indicator */}
              <div style={{ textAlign: 'center' }}>
                {isRecording ? (
                  <div>
                    <div style={{ fontSize: '18px', fontWeight: 800, color: '#EF4444', letterSpacing: '0.05em' }}>
                      ● RECORDING LIVE ({formatTimer(recordingSeconds)})
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                      Speak notes about {leadName}'s site visit...
                    </div>
                  </div>
                ) : (
                  <div>
                    <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-main)' }}>
                      Tap to Start Recording Site Visit Notes
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                      Captures client impressions, objections & required follow-ups
                    </div>
                  </div>
                )}
              </div>

              {/* Live Waveform Indicator when Recording */}
              {isRecording && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  height: '32px',
                  padding: '0 20px'
                }}>
                  {[12, 24, 16, 32, 20, 28, 14, 30, 22, 18, 26, 12].map((height, i) => (
                    <div
                      key={i}
                      style={{
                        width: '4px',
                        height: `${height}px`,
                        backgroundColor: '#3B82F6',
                        borderRadius: '2px',
                        animation: 'pulse-ai 0.6s infinite alternate',
                        animationDelay: `${i * 0.08}s`
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* STATE: AI Summarizing Spinner */}
          {isSummarizing && (
            <div style={{ padding: '30px 0', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
              <Sparkles size={36} className="pulse-ai" style={{ color: 'var(--accent)' }} />
              <div>
                <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-main)' }}>
                  Zenexa AI Summarizing Voice Note...
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                  Extracting key property preferences, questions & action deadlines
                </div>
              </div>
            </div>
          )}

          {/* STATE 3: AI Summary Result */}
          {summaryReady && (
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{
                padding: '14px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'rgba(37, 99, 235, 0.08)',
                border: '1px solid rgba(37, 99, 235, 0.3)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Sparkles size={14} className="pulse-ai" /> 🤖 AI Auto-Summary
                  </span>
                  <span className="badge badge-success" style={{ fontSize: '10px' }}>Confidence: 99.2%</span>
                </div>

                {/* 3 Structured Key Takeaways */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12.5px', color: 'var(--text-main)' }}>
                  <div>
                    <strong>📝 Executive Summary:</strong> {leadName} loved floor-to-ceiling ocean views in Sky Penthouse 12A; asked about HOA coverage for private pool.
                  </div>
                  <div>
                    <strong>🎯 Buyer Sentiment:</strong> Extremely high intent. Requested formal financing breakdown.
                  </div>
                  <div>
                    <strong>⚡ Auto-Created Action Item:</strong> Follow up with HOA documents & proposal by Friday 10:00 AM.
                  </div>
                </div>
              </div>

              {/* Transcript Accordion */}
              <div style={{
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                fontSize: '11.5px',
                color: 'var(--text-muted)'
              }}>
                <strong style={{ color: 'var(--text-main)' }}>Raw Transcript:</strong> "Client loved the floor-to-ceiling windows and ocean view in Sky Penthouse 12A, but asked if HOA covers private pool maintenance. Wants financing breakdown by Friday."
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
            style={{ height: '36px', fontSize: '12px' }}
          >
            Cancel
          </button>

          {summaryReady && (
            <button
              onClick={handleSave}
              className="btn btn-primary"
              style={{ height: '36px', fontSize: '12.5px', gap: '6px' }}
            >
              {isSaved ? (
                <>
                  <Check size={16} /> Saved to Client Timeline!
                </>
              ) : (
                <>
                  <Sparkles size={16} /> Save AI Summary to {leadName}
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
